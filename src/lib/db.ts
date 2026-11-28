import mysql, { Pool, RowDataPacket, ResultSetHeader } from 'mysql2/promise';

export interface ContactSubmission {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  interest: string | null;
  message: string | null;
  source: string;
  status: 'new' | 'contacted' | 'resolved' | 'archived';
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContactSubmissionInput {
  name: string;
  email: string;
  phone?: string | null;
  interest?: string | null;
  message?: string | null;
  source?: string;
  ip_address?: string | null;
  user_agent?: string | null;
}

declare global {
  // eslint-disable-next-line no-var
  var __mysqlPool: Pool | undefined;
}

export function getDbPool(): Pool {
  if (globalThis.__mysqlPool) {
    return globalThis.__mysqlPool;
  }

  const host = process.env.MYSQL_HOST || '127.0.0.1';
  const port = parseInt(process.env.MYSQL_PORT || '3306', 10);
  const user = process.env.MYSQL_USER || 'root';
  const password = process.env.MYSQL_PASSWORD || '';
  const database = process.env.MYSQL_DATABASE || 'insurance_calculator';

  const pool = mysql.createPool({
    host,
    port,
    user,
    password,
    database,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    connectTimeout: 5000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
  });

  if (process.env.NODE_ENV !== 'production') {
    globalThis.__mysqlPool = pool;
  }

  return pool;
}

/**
 * Ensures the contact_submissions table exists.
 */
export async function ensureContactTableExists(): Promise<void> {
  const pool = getDbPool();
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contact_submissions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NULL,
        interest VARCHAR(150) NULL,
        message TEXT NULL,
        source VARCHAR(100) DEFAULT 'contact_page',
        status VARCHAR(50) DEFAULT 'new',
        ip_address VARCHAR(100) NULL,
        user_agent TEXT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_created_at (created_at),
        INDEX idx_status (status),
        INDEX idx_email (email)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
  } catch (error: unknown) {
    const err = error as { code?: string; message?: string };
    const host = process.env.MYSQL_HOST || '127.0.0.1';
    const port = process.env.MYSQL_PORT || '3306';
    if (err.code === 'ETIMEDOUT') {
      console.error(
        `[MySQL Error] Connection to ${host}:${port} timed out (ETIMEDOUT). ` +
        `If connecting to a remote VPS, port ${port} is likely blocked by the VPS firewall (ufw/CloudPanel) or MySQL is bound to 127.0.0.1.`
      );
    } else if (err.code === 'ECONNREFUSED') {
      console.error(`[MySQL Error] Connection refused at ${host}:${port}. Verify MySQL is running.`);
    }
    throw error;
  }
}

/**
 * Inserts a new contact form submission into MySQL.
 */
export async function saveContactSubmission(
  input: ContactSubmissionInput
): Promise<{ id: number }> {
  await ensureContactTableExists();
  const pool = getDbPool();

  const query = `
    INSERT INTO contact_submissions 
      (name, email, phone, interest, message, source, ip_address, user_agent)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    input.name.trim(),
    input.email.trim().toLowerCase(),
    input.phone?.trim() || null,
    input.interest?.trim() || null,
    input.message?.trim() || null,
    input.source?.trim() || 'contact_page',
    input.ip_address || null,
    input.user_agent ? input.user_agent.slice(0, 500) : null,
  ];

  const [result] = await pool.execute<ResultSetHeader>(query, values);
  return { id: result.insertId };
}

/**
 * Retrieves contact submissions (with optional pagination and filtering).
 */
export async function getContactSubmissions(options?: {
  limit?: number;
  offset?: number;
  status?: string;
}): Promise<{ submissions: ContactSubmission[]; total: number }> {
  await ensureContactTableExists();
  const pool = getDbPool();

  const limit = Math.max(1, Math.min(100, options?.limit ?? 50));
  const offset = Math.max(0, options?.offset ?? 0);
  const status = options?.status?.trim();

  let countSql = 'SELECT COUNT(*) as count FROM contact_submissions';
  let querySql = `
    SELECT id, name, email, phone, interest, message, source, status, ip_address, user_agent, created_at, updated_at
    FROM contact_submissions
  `;
  const params: (string | number)[] = [];

  if (status) {
    countSql += ' WHERE status = ?';
    querySql += ' WHERE status = ?';
    params.push(status);
  }

  querySql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';

  const [countRows] = await pool.query<RowDataPacket[]>(countSql, status ? [status] : []);
  const total = Number(countRows[0]?.count || 0);

  const [rows] = await pool.query<RowDataPacket[]>(querySql, [...params, limit, offset]);

  return {
    submissions: rows as ContactSubmission[],
    total,
  };
}

/**
 * Updates status of a contact submission (e.g. 'new' -> 'contacted' -> 'resolved').
 */
export async function updateContactStatus(
  id: number,
  status: 'new' | 'contacted' | 'resolved' | 'archived'
): Promise<boolean> {
  const pool = getDbPool();
  const [result] = await pool.execute<ResultSetHeader>(
    'UPDATE contact_submissions SET status = ? WHERE id = ?',
    [status, id]
  );
  return result.affectedRows > 0;
}
