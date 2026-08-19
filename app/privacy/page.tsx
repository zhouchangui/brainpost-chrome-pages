import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — BrainPost.me Capture",
  description: "How the BrainPost.me Capture Chrome extension processes and protects data.",
  openGraph: {
    title: "Privacy Policy — BrainPost.me Capture",
    description: "How the BrainPost.me Capture Chrome extension processes and protects data.",
    images: [],
  },
  twitter: {
    title: "Privacy Policy — BrainPost.me Capture",
    description: "How the BrainPost.me Capture Chrome extension processes and protects data.",
    images: [],
  },
};

export default function Privacy() {
  return (
    <main className="privacy-shell">
      <nav className="nav" aria-label="Privacy navigation">
        <a className="brand" href="/" aria-label="BrainPost.me Capture home">
          <span className="brand-mark" aria-hidden="true">B</span>
          <span>BrainPost.me <em>Capture</em></span>
        </a>
        <div className="nav-links">
          <a href="https://github.com/zhouchangui/brainpost-chrome-pages/issues">Support</a>
          <a className="nav-cta" href="/">Back to overview</a>
        </div>
      </nav>

      <article className="policy">
        <header>
          <p className="eyebrow">Privacy policy · Last updated August 19, 2026</p>
          <h1>Clear boundaries for every capture.</h1>
          <p>This policy applies to the BrainPost.me Capture browser extension and the BrainPost capture service.</p>
        </header>

        <section>
          <h2>Data the extension processes</h2>
          <p>BrainPost.me Capture processes data only after you explicitly start a capture. Depending on what you choose to save, the extension sends:</p>
          <ul>
            <li>the current page title, HTTP(S) URL, and capture time;</li>
            <li>visible text or a media URL that you select; and</li>
            <li>the active BrainPost project and Vault routing information needed to deliver the capture.</li>
          </ul>
          <p>Page URLs may contain query parameters. The extension does not read passwords, cookies, form fields, hidden DOM content, browsing history, or private bookmarks, and it does not scan or upload pages in the background.</p>
          <p>Your BrainPost Identity Token is stored in Chrome extension-local storage. It is sent only to the BrainPost API for authentication and is not accessible to scripts running on web pages.</p>
        </section>

        <section>
          <h2>How data is used</h2>
          <p>Captured data is used only to authenticate your request, process the content you submitted, and sync the result to your active local Obsidian Vault. It is not sold, used for advertising, or used for unrelated analytics.</p>
          <p>Data is transmitted to BrainPost over HTTPS. Supabase provides identity and business-data infrastructure. If you enable cloud-assisted organization, the content you selected may also be processed through the model provider or gateway identified in the Chrome Web Store data-use disclosure.</p>
        </section>

        <section>
          <h2>Retention and deletion</h2>
          <p>You can permanently delete an individual cloud capture from your BrainPost account or revoke your Identity Token. BrainPost currently has no automatic deletion period. Deleting a cloud capture does not delete a note that has already been written to your local Obsidian Vault.</p>
        </section>

        <section>
          <h2>Support and policy changes</h2>
          <p>For data access, deletion, privacy, or support requests, use <a href="https://github.com/zhouchangui/brainpost-chrome-pages/issues">BrainPost Chrome Pages Issues</a>. Do not include Identity Tokens, private note content, or other credentials in an issue.</p>
          <p>We will update this policy and the Chrome Web Store disclosure before materially changing how the extension processes data.</p>
        </section>

        <section lang="zh-CN" className="zh-policy">
          <p className="eyebrow">中文说明 · 最后更新于 2026 年 8 月 19 日</p>
          <h2>BrainPost.me Capture 隐私政策</h2>
          <p>扩展仅在你主动发起采集后处理数据。根据你选择保存的内容，扩展会发送当前页面标题、HTTP(S) URL、采集时间、你选择的可见文本或媒体 URL，以及投递所需的 BrainPost 项目和已激活 Vault 路由信息。</p>
          <p>扩展不会读取密码、Cookie、表单字段、隐藏 DOM、浏览历史或私密收藏夹，也不会在后台扫描或上传页面内容。Identity Token 保存在 Chrome 扩展本地存储中，仅在调用 BrainPost API 鉴权时发送，网页脚本无法访问。</p>
          <p>采集数据仅用于鉴权、处理你主动提交的内容并将结果同步到当前激活的本地 Obsidian Vault。数据不会被出售、用于广告或无关分析。数据通过 HTTPS 发送；若启用云端辅助整理，所选内容还可能由 Chrome Web Store 数据使用声明中列明的模型服务商或网关处理。</p>
          <p>你可以在 BrainPost 账户中永久删除单条云端 Capture，或撤销 Identity Token。删除云端 Capture 不会删除已经写入本地 Obsidian Vault 的笔记。</p>
          <p>如需数据访问、删除、隐私或产品支持，请使用 <a href="https://github.com/zhouchangui/brainpost-chrome-pages/issues">GitHub Issues</a>。请勿在 Issue 中提供 Identity Token、私密笔记内容或其他凭据。</p>
        </section>
      </article>

      <footer>
        <span>BrainPost.me Capture</span>
        <div><a href="/">Overview</a><a href="https://github.com/zhouchangui/brainpost-chrome-pages/issues">Support</a><a href="https://brainpost.me/">Main website</a></div>
      </footer>
    </main>
  );
}
