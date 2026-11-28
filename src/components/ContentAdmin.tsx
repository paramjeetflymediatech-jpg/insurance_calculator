'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import type { BlogPost, FaqItem, SeoSettings, SiteContent } from '../types/siteContent';
import { INSURANCE_PRODUCTS } from '../data/insuranceProducts';

type AdminTab = 'seo' | 'blog' | 'faq' | 'contacts';
type SeoKey = 'homeSeo' | 'blogSeo' | 'contactSeo' | string;

interface AdminContact {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  interest: string | null;
  message: string | null;
  source: string;
  status: 'new' | 'contacted' | 'resolved' | 'archived';
  ip_address: string | null;
  created_at: string;
}

const blankSeo: SeoSettings = { title: '', description: '', canonicalPath: '', ogTitle: '', ogDescription: '', ogImage: '' };
const newPost = (): BlogPost => ({
  id: crypto.randomUUID(), slug: '', title: '', excerpt: '', body: '', category: 'Insurance guide',
  publishedAt: new Date().toISOString().slice(0, 10), published: false, seoTitle: '', seoDescription: '', ogImage: ''
});

function SeoFields({ value, onChange }: { value: SeoSettings; onChange: (value: SeoSettings) => void }) {
  const set = (key: keyof SeoSettings, next: string) => onChange({ ...value, [key]: next });
  return <div className="admin-field-grid">
    <label>SEO title<input value={value.title} onChange={(event) => set('title', event.target.value)} maxLength={120} placeholder="Page title for search results" /></label>
    <label>Canonical path<input value={value.canonicalPath} onChange={(event) => set('canonicalPath', event.target.value)} placeholder="/ or /insurance/travel" /></label>
    <label className="admin-field-wide">Meta description<textarea value={value.description} onChange={(event) => set('description', event.target.value)} maxLength={320} rows={3} placeholder="A clear summary of this page" /></label>
    <label>Open Graph title<input value={value.ogTitle} onChange={(event) => set('ogTitle', event.target.value)} maxLength={120} placeholder="Uses SEO title when blank" /></label>
    <label>Social image URL<input value={value.ogImage} onChange={(event) => set('ogImage', event.target.value)} placeholder="/images/social-card.jpg" /></label>
    <label className="admin-field-wide">Open Graph description<textarea value={value.ogDescription} onChange={(event) => set('ogDescription', event.target.value)} maxLength={320} rows={3} placeholder="Uses meta description when blank" /></label>
  </div>;
}

export function ContentAdmin() {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [password, setPassword] = useState('');
  const [tab, setTab] = useState<AdminTab>('seo');
  const [seoKey, setSeoKey] = useState<SeoKey>('homeSeo');
  const [productId, setProductId] = useState<string>(INSURANCE_PRODUCTS[0].id);
  const [selectedPostId, setSelectedPostId] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  // Contact inquiries state
  const [contacts, setContacts] = useState<AdminContact[]>([]);
  const [contactsTotal, setContactsTotal] = useState(0);
  const [contactsLoading, setContactsLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');

  const loadContent = async () => {
    const response = await fetch('/api/admin/content', { cache: 'no-store' });
    if (!response.ok) return false;
    const data = await response.json() as SiteContent;
    setContent(data);
    setSelectedPostId((current) => current || data.blogPosts[0]?.id || '');
    return true;
  };

  const loadContacts = async (filter = statusFilter) => {
    setContactsLoading(true);
    try {
      const url = filter && filter !== 'all' ? `/api/admin/contacts?status=${encodeURIComponent(filter)}` : '/api/admin/contacts';
      const response = await fetch(url, { cache: 'no-store' });
      if (response.ok) {
        const data = await response.json() as { submissions: AdminContact[]; total: number };
        setContacts(data.submissions || []);
        setContactsTotal(data.total || 0);
      }
    } catch {
      // ignore
    } finally {
      setContactsLoading(false);
    }
  };

  useEffect(() => {
    void loadContent();
  }, []);

  useEffect(() => {
    if (content && tab === 'contacts') {
      void loadContacts(statusFilter);
    }
  }, [tab, statusFilter, content]);

  const login = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || 'Could not sign in.');
      await loadContent();
      setPassword('');
      setMessage('Signed in. Your content is ready to edit.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not sign in.');
    } finally {
      setBusy(false);
    }
  };

  const save = async () => {
    if (!content) return;
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch('/api/admin/content', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(content) });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || 'Could not save the content.');
      setMessage('Saved. The public pages will now use your changes.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not save the content.');
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setContent(null);
    setMessage('You are signed out.');
  };

  const updateSeo = (next: SeoSettings) => {
    if (!content) return;
    if (seoKey === 'homeSeo' || seoKey === 'blogSeo' || seoKey === 'contactSeo') setContent({ ...content, [seoKey]: next });
    else setContent({ ...content, productSeo: { ...content.productSeo, [productId]: next } });
  };

  const updateContactStatus = async (id: number, nextStatus: AdminContact['status']) => {
    try {
      const res = await fetch('/api/admin/contacts', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: nextStatus }),
      });
      if (res.ok) {
        setContacts((current) => current.map((c) => (c.id === id ? { ...c, status: nextStatus } : c)));
      }
    } catch {
      // ignore
    }
  };

  const currentSeo = !content ? blankSeo : seoKey === 'homeSeo' ? content.homeSeo : seoKey === 'blogSeo' ? content.blogSeo : seoKey === 'contactSeo' ? content.contactSeo : content.productSeo[productId] || blankSeo;
  const selectedPost = content?.blogPosts.find((post) => post.id === selectedPostId);
  const updatePost = (next: BlogPost) => content && setContent({ ...content, blogPosts: content.blogPosts.map((post) => post.id === next.id ? next : post) });
  const updateFaq = (id: string, patch: Partial<FaqItem>) => content && setContent({ ...content, faqs: content.faqs.map((faq) => faq.id === id ? { ...faq, ...patch } : faq) });

  if (!content) return (
    <main className="admin-login-page">
      <section className="admin-login-card">
        <div className="admin-login-brand">
          <div className="admin-login-icon">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="section-eyebrow">Insure Horizons</div>
            <h1>Content admin</h1>
          </div>
        </div>
        <p>Sign in to update blog articles, FAQs, search metadata, and review customer inquiries from MySQL.</p>
        <form onSubmit={login}>
          <label>
            Admin password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              placeholder="Enter your admin password"
              required
            />
          </label>
          <button className="button-primary" type="submit" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in to Admin'} <ArrowRight className="w-4 h-4" />
          </button>
        </form>
        {message && <p className="admin-message" role="status">{message}</p>}
        <a className="admin-back-link" href="/">← Return to the website</a>
      </section>
    </main>
  );

  return (
    <main className="admin-page">
      <header className="admin-topbar"><a href="/">Insure<span>Horizons</span></a><div><span>Content manager</span><button type="button" onClick={logout}>Sign out</button></div></header>
      <section className="admin-workspace">
        <div className="admin-page-heading">
          <div>
            <div className="section-eyebrow">Website content</div>
            <h1>Manage your site</h1>
            <p>Edit articles, FAQs, search metadata, and review customer inquiries from the database.</p>
          </div>
          {tab !== 'contacts' && (
            <button className="button-primary" type="button" onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
          )}
        </div>
        {message && <p className="admin-message" role="status">{message}</p>}
        <div className="admin-layout">
          <nav className="admin-tabs" aria-label="Content sections">
            <button type="button" className={tab === 'seo' ? 'active' : ''} onClick={() => setTab('seo')}>SEO settings</button>
            <button type="button" className={tab === 'blog' ? 'active' : ''} onClick={() => setTab('blog')}>Blog posts <span>{content.blogPosts.length}</span></button>
            <button type="button" className={tab === 'faq' ? 'active' : ''} onClick={() => setTab('faq')}>FAQs <span>{content.faqs.length}</span></button>
            <button type="button" className={tab === 'contacts' ? 'active' : ''} onClick={() => setTab('contacts')}>Contact inquiries <span>{contactsTotal}</span></button>
          </nav>

          <section className="admin-editor">
            {tab === 'seo' && <>
              <div className="admin-editor-heading"><h2>Search and social settings</h2><p>Set page titles, descriptions, canonical URLs, and social preview fields.</p></div>
              <label className="admin-site-url">Website URL<input value={content.siteUrl} onChange={(event) => setContent({ ...content, siteUrl: event.target.value })} placeholder="https://example.com" /></label>
              <div className="admin-select-row"><label>Edit metadata for<select value={seoKey} onChange={(event) => setSeoKey(event.target.value)}><option value="homeSeo">Home page</option><option value="blogSeo">Blogs index</option><option value="contactSeo">Contact page</option><option value="product">Insurance product page</option></select></label>{seoKey === 'product' && <label>Product<select value={productId} onChange={(event) => setProductId(event.target.value)}>{INSURANCE_PRODUCTS.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}</select></label>}</div>
              <SeoFields value={currentSeo} onChange={updateSeo} />
              <div className="admin-divider" />
              <div className="admin-editor-heading"><h2>Home page content</h2><p>These headings and introductions also appear in the public blog and FAQ sections.</p></div>
              <div className="admin-field-grid"><label>Blog section heading<input value={content.blogHeading} onChange={(event) => setContent({ ...content, blogHeading: event.target.value })} /></label><label>FAQ section heading<input value={content.faqHeading} onChange={(event) => setContent({ ...content, faqHeading: event.target.value })} /></label><label>Blog introduction<textarea rows={3} value={content.blogIntro} onChange={(event) => setContent({ ...content, blogIntro: event.target.value })} /></label><label>FAQ introduction<textarea rows={3} value={content.faqIntro} onChange={(event) => setContent({ ...content, faqIntro: event.target.value })} /></label></div>
            </>}

            {tab === 'blog' && <>
              <div className="admin-editor-heading"><h2>Blog articles</h2><p>Draft, publish, edit, and optimize each guide. Use plain text with a blank line between paragraphs.</p></div>
              <div className="admin-post-list">{content.blogPosts.map((post) => <button className={post.id === selectedPostId ? 'selected' : ''} type="button" key={post.id} onClick={() => setSelectedPostId(post.id)}><span>{post.title || 'Untitled article'}</span><small>{post.published ? 'Published' : 'Draft'}</small></button>)}<button className="admin-add-post" type="button" onClick={() => { const post = newPost(); setContent({ ...content, blogPosts: [...content.blogPosts, post] }); setSelectedPostId(post.id); }}>+ Add article</button></div>
              {selectedPost && <div className="admin-article-editor">
                <div className="admin-field-grid"><label>Article title<input value={selectedPost.title} onChange={(event) => updatePost({ ...selectedPost, title: event.target.value })} /></label><label>URL slug<input value={selectedPost.slug} onChange={(event) => updatePost({ ...selectedPost, slug: event.target.value.toLowerCase() })} placeholder="lowercase-with-hyphens" /></label><label>Category<input value={selectedPost.category} onChange={(event) => updatePost({ ...selectedPost, category: event.target.value })} /></label><label>Publish date<input type="date" value={selectedPost.publishedAt} onChange={(event) => updatePost({ ...selectedPost, publishedAt: event.target.value })} /></label><label className="admin-field-wide">Short summary<textarea rows={3} value={selectedPost.excerpt} onChange={(event) => updatePost({ ...selectedPost, excerpt: event.target.value })} /></label><label className="admin-field-wide">Article body<textarea className="admin-body-input" rows={14} value={selectedPost.body} onChange={(event) => updatePost({ ...selectedPost, body: event.target.value })} /></label><label>SEO title<input value={selectedPost.seoTitle} onChange={(event) => updatePost({ ...selectedPost, seoTitle: event.target.value })} /></label><label>Social image URL<input value={selectedPost.ogImage} onChange={(event) => updatePost({ ...selectedPost, ogImage: event.target.value })} placeholder="/images/article-card.jpg" /></label><label className="admin-field-wide">SEO description<textarea rows={3} value={selectedPost.seoDescription} onChange={(event) => updatePost({ ...selectedPost, seoDescription: event.target.value })} /></label></div>
                <div className="admin-post-actions"><label className="admin-publish-toggle"><input type="checkbox" checked={selectedPost.published} onChange={(event) => updatePost({ ...selectedPost, published: event.target.checked })} /> Published on the website</label><button className="admin-delete-button" type="button" onClick={() => { const posts = content.blogPosts.filter((post) => post.id !== selectedPost.id); setContent({ ...content, blogPosts: posts }); setSelectedPostId(posts[0]?.id || ''); }}>Delete article</button></div>
              </div>}
            </>}

            {tab === 'faq' && <>
              <div className="admin-editor-heading"><h2>Frequently asked questions</h2><p>These answers appear on the home page and as structured FAQ data for search engines.</p></div>
              <div className="admin-faq-list">{content.faqs.map((faq) => <div className="admin-faq-row" key={faq.id}><div className="admin-field-grid"><label className="admin-field-wide">Question<input value={faq.question} onChange={(event) => updateFaq(faq.id, { question: event.target.value })} /></label><label className="admin-field-wide">Answer<textarea rows={4} value={faq.answer} onChange={(event) => updateFaq(faq.id, { answer: event.target.value })} /></label></div><button className="admin-delete-button" type="button" onClick={() => setContent({ ...content, faqs: content.faqs.filter((item) => item.id !== faq.id) })}>Remove question</button></div>)}</div>
              <button className="admin-add-faq" type="button" onClick={() => setContent({ ...content, faqs: [...content.faqs, { id: crypto.randomUUID(), question: '', answer: '' }] })}>+ Add question</button>
            </>}

            {tab === 'contacts' && <>
              <div className="admin-inquiries-header">
                <div className="admin-editor-heading">
                  <h2>Contact inquiries ({contactsTotal})</h2>
                  <p>Inquiries received from the contact form and home page, stored in MySQL database.</p>
                </div>
                <div className="admin-status-filters">
                  {['all', 'new', 'contacted', 'resolved', 'archived'].map((f) => (
                    <button
                      key={f}
                      type="button"
                      className={statusFilter === f ? 'active' : ''}
                      onClick={() => setStatusFilter(f)}
                    >
                      {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                  ))}
                  <button type="button" onClick={() => void loadContacts(statusFilter)} style={{ marginLeft: '4px' }}>
                    ↻ Refresh
                  </button>
                </div>
              </div>

              {contactsLoading ? (
                <div className="admin-empty-inquiries">Loading inquiries from MySQL...</div>
              ) : contacts.length === 0 ? (
                <div className="admin-empty-inquiries">
                  <p>No contact inquiries found matching the selected filter ({statusFilter}).</p>
                </div>
              ) : (
                <div className="admin-inquiries-list">
                  {contacts.map((inquiry) => (
                    <div className="admin-inquiry-card" key={inquiry.id}>
                      <div className="admin-inquiry-top">
                        <div className="admin-inquiry-customer">
                          <strong>{inquiry.name}</strong>
                          <div className="admin-inquiry-meta">
                            <span>Email: <a href={`mailto:${inquiry.email}`}>{inquiry.email}</a></span>
                            {inquiry.phone && (
                              <span>Phone: <a href={`tel:${inquiry.phone}`}>{inquiry.phone}</a></span>
                            )}
                            {inquiry.interest && (
                              <span>Interested in: <b>{inquiry.interest}</b></span>
                            )}
                          </div>
                        </div>
                        <div className="admin-inquiry-badges">
                          <span className="admin-badge-source">
                            {inquiry.source === 'home_page' ? 'Home page' : 'Contact page'}
                          </span>
                          <select
                            className={`admin-status-select status-${inquiry.status}`}
                            value={inquiry.status}
                            onChange={(e) => void updateContactStatus(inquiry.id, e.target.value as AdminContact['status'])}
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="resolved">Resolved</option>
                            <option value="archived">Archived</option>
                          </select>
                        </div>
                      </div>

                      {inquiry.message && (
                        <div className="admin-inquiry-message">
                          {inquiry.message}
                        </div>
                      )}

                      <div className="admin-inquiry-footer">
                        <span>Received: {new Date(inquiry.created_at).toLocaleString()}</span>
                        <span>ID #{inquiry.id}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>}
          </section>
        </div>
      </section>
    </main>
  );
}
