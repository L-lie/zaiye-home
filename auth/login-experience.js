function escapeAttribute(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function loginControlsMarkup({ assetRoot, showStatus = false } = {}) {
  const root = escapeAttribute(assetRoot || "../");
  return `
    ${showStatus ? '<div id="status" class="login-status" role="status" aria-live="polite">正在检查登录状态...</div>' : ""}
    <section id="loginPanel">
      <label class="login-policy-consent">
        <input id="loginPolicyConsent" type="checkbox" />
        <span>我已阅读并同意<a href="https://zaiye.art/terms.html" target="_blank" rel="noopener">《用户协议》</a>和<a href="https://zaiye.art/privacy.html" target="_blank" rel="noopener">《隐私政策》</a></span>
      </label>
      <div class="login-method-row">
        <span>其他登录方式</span>
        <div id="oauthButtons" class="login-oauth-icons">
          <span class="login-provider-option">
            <button class="login-provider-icon" type="button" data-provider="github" data-oauth="github" data-login-action disabled aria-label="使用 GitHub 登录" title="使用 GitHub 登录">
              <img src="${root}/auth/assets/github.svg" alt="" width="20" height="20" />
            </button>
            <small class="login-last-used-marker" data-last-used-method="github" hidden>上次使用</small>
          </span>
          <span class="login-provider-option">
            <button class="login-provider-icon" type="button" data-provider="google" data-oauth="google" data-login-action disabled aria-label="使用 Google 登录" title="使用 Google 登录">
              <img src="${root}/auth/assets/google.svg" alt="" width="20" height="20" />
            </button>
            <small class="login-last-used-marker" data-last-used-method="google" hidden>上次使用</small>
          </span>
        </div>
      </div>
      <div id="emailPanel" class="login-email-panel">
        <div class="login-divider"><span>邮箱与密码</span></div>
        <div class="login-auth-tabs" role="tablist" aria-label="邮箱登录方式">
          <button class="is-active" type="button" role="tab" aria-selected="true" data-email-auth-mode="login">登录</button>
          <button type="button" role="tab" aria-selected="false" data-email-auth-mode="register">注册</button>
          <button type="button" role="tab" aria-selected="false" data-email-auth-mode="reset">忘记密码</button>
        </div>
        <form id="emailPasswordForm" class="login-form" autocomplete="on">
          <label for="loginEmail">邮箱 <small class="login-last-used-marker" data-last-used-method="email" hidden>上次使用</small></label>
          <input id="loginEmail" name="email" type="email" autocomplete="username" required />
          <label for="loginPassword">密码</label>
          <input id="loginPassword" name="password" type="password" autocomplete="current-password" minlength="8" maxlength="128" required />
          <label id="loginPasswordConfirmField" for="loginPasswordConfirm" hidden>确认密码</label>
          <input id="loginPasswordConfirm" name="passwordConfirm" type="password" autocomplete="new-password" minlength="8" maxlength="128" hidden />
          <button id="emailPrimaryAction" type="submit" data-login-action disabled>登录</button>
        </form>
        <form id="emailVerifyForm" class="login-form" hidden>
          <label for="loginToken">验证码</label>
          <input id="loginToken" name="token" inputmode="numeric" autocomplete="one-time-code" minlength="6" maxlength="8" required />
          <button id="emailVerifyAction" type="submit" data-login-action disabled>验证并继续</button>
        </form>
      </div>
    </section>`;
}

export function loginExperienceMarkup({
  assetRoot,
  logoSrc,
  title = "登录语藏",
  description = "使用同一个 Prompt Vault 账号进入语藏。",
  controls = "",
  footer = "登录不会上传、同步或公开你扩展中的本地 Prompt。",
} = {}) {
  const root = escapeAttribute(assetRoot || "../");
  return `
    <section class="login-experience" aria-labelledby="loginExperienceTitle">
      <aside class="login-showcase" aria-label="语藏与 Prompt Vault 功能展示">
        <div class="login-showcase-copy">
          <p>从灵感到长期复用</p>
          <h2>把散落的 Prompt<br />收进自己的创作系统</h2>
        </div>
        <div class="login-slides" data-login-slides>
          <figure class="login-slide is-active" data-login-slide>
            <img src="${root}/assets/prompt-vault-desktop.png" alt="Prompt Vault 桌面端的分类、搜索与 Prompt 查看界面" width="1520" height="1160" />
            <figcaption><strong>收集与整理</strong><span>分类、搜索、编辑和复用自己的 Prompt</span></figcaption>
          </figure>
          <figure class="login-slide" data-login-slide hidden>
            <img src="${root}/assets/prompt-vault-mobile.png" alt="Prompt Vault 窄窗口中的 Prompt 卡片与快捷操作" width="720" height="1196" />
            <figcaption><strong>随时调用</strong><span>在不同窗口中快速找到需要的内容</span></figcaption>
          </figure>
          <figure class="login-slide" data-login-slide hidden>
            <img src="${root}/assets/prompt-vault-product.jpg" alt="Prompt Vault 桌面端与移动端产品界面组合展示" width="5280" height="3300" />
            <figcaption><strong>连接语藏社区</strong><span>发现公开作品，再收进自己的 Prompt Vault</span></figcaption>
          </figure>
        </div>
        <div class="login-slide-controls" role="group" aria-label="切换功能展示">
          <button class="is-active" type="button" data-login-slide-to="0" aria-label="查看收集与整理" aria-pressed="true"></button>
          <button type="button" data-login-slide-to="1" aria-label="查看随时调用" aria-pressed="false"></button>
          <button type="button" data-login-slide-to="2" aria-label="查看连接语藏社区" aria-pressed="false"></button>
        </div>
      </aside>
      <div class="login-entry">
        <div class="login-entry-inner">
          <header class="login-brand-block">
            <img src="${escapeAttribute(logoSrc)}" alt="" width="62" height="62" />
            <div><strong>语藏</strong><span>PROMPT VAULT</span></div>
          </header>
          <h1 id="loginExperienceTitle">${title}</h1>
          <p class="login-description">${description}</p>
          <div class="login-controls">${controls}</div>
          <p class="login-privacy">${footer}</p>
        </div>
      </div>
    </section>`;
}

export function bindLoginConsent(root) {
  const checkbox = root.querySelector("#loginPolicyConsent");
  const actions = [...root.querySelectorAll("[data-login-action]")];
  const busyActions = new WeakSet();
  const allowed = () => Boolean(checkbox?.checked);
  const refresh = () => actions.forEach((action) => {
    action.disabled = !allowed() || busyActions.has(action);
  });
  const setBusy = (action, busy) => {
    if (!action) return;
    if (busy) busyActions.add(action); else busyActions.delete(action);
    refresh();
  };
  checkbox?.addEventListener("change", refresh);
  refresh();
  return { allowed, refresh, setBusy };
}

export function applyLastLoginHint(root, { method = "", email = "" } = {}) {
  root.querySelectorAll("[data-last-used-method]").forEach((marker) => {
    marker.hidden = marker.dataset.lastUsedMethod !== method;
  });
  const emailInput = root.querySelector("#loginEmail");
  if (emailInput && email) emailInput.value = email;
}

export function bindEmailPasswordAuth(root, {
  client,
  consent,
  setStatus,
  onSession,
  translate = (zh) => zh,
  lastMethodKey = "yucangLastAuthMethod",
  lastEmailKey = "yucangLastAuthEmail",
} = {}) {
  const form = root.querySelector("#emailPasswordForm");
  const verifyForm = root.querySelector("#emailVerifyForm");
  const emailInput = root.querySelector("#loginEmail");
  const passwordInput = root.querySelector("#loginPassword");
  const confirmInput = root.querySelector("#loginPasswordConfirm");
  const confirmLabel = root.querySelector("#loginPasswordConfirmField");
  const primaryAction = root.querySelector("#emailPrimaryAction");
  const verifyAction = root.querySelector("#emailVerifyAction");
  const tabs = [...root.querySelectorAll("[data-email-auth-mode]")];
  let mode = "login";
  let pendingEmail = "";
  let pendingPassword = "";

  const text = (zh, en) => translate(zh, en);
  const normalizedEmail = () => String(emailInput?.value || "").trim().toLowerCase();
  const validatedPassword = () => {
    const password = String(passwordInput?.value || "");
    if (password.length < 8) throw new Error(text("密码至少需要 8 个字符。", "Password must be at least 8 characters."));
    if (password.length > 128) throw new Error(text("密码不能超过 128 个字符。", "Password cannot exceed 128 characters."));
    if (mode !== "login" && password !== String(confirmInput?.value || "")) {
      throw new Error(text("两次输入的密码不一致。", "The passwords do not match."));
    }
    return password;
  };
  const setBusy = (button, busy) => {
    consent?.setBusy(button, busy);
  };
  const remember = (email) => {
    localStorage.setItem(lastMethodKey, "email");
    localStorage.setItem(lastEmailKey, email);
    applyLastLoginHint(root, { method: "email", email });
  };
  const updateMode = (nextMode) => {
    mode = ["login", "register", "reset"].includes(nextMode) ? nextMode : "login";
    pendingEmail = "";
    pendingPassword = "";
    tabs.forEach((tab) => {
      const active = tab.dataset.emailAuthMode === mode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    const needsConfirmation = mode !== "login";
    confirmLabel.hidden = !needsConfirmation;
    confirmInput.hidden = !needsConfirmation;
    confirmInput.required = needsConfirmation;
    passwordInput.autocomplete = mode === "login" ? "current-password" : "new-password";
    form.hidden = false;
    verifyForm.hidden = true;
    primaryAction.textContent = mode === "login"
      ? text("登录", "Sign in")
      : text("发送验证码", "Send verification code");
    setStatus(mode === "login"
      ? text("使用邮箱和密码登录。", "Sign in with your email and password.")
      : mode === "register"
        ? text("设置密码并验证邮箱完成注册。", "Set a password and verify your email to register.")
        : text("验证邮箱后设置新密码。", "Verify your email to set a new password."));
  };

  tabs.forEach((tab) => tab.addEventListener("click", () => updateMode(tab.dataset.emailAuthMode)));
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!consent?.allowed()) return setStatus(text("请先阅读并同意用户协议和隐私政策。", "Please agree to the Terms and Privacy Policy first."), true);
    const button = event.submitter || primaryAction;
    setBusy(button, true);
    try {
      const email = normalizedEmail();
      const password = validatedPassword();
      if (mode === "login") {
        const { data, error } = await client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (!data.session) throw new Error(text("登录会话未建立。", "The sign-in session was not created."));
        remember(email);
        await onSession(data.session);
        return;
      }
      const { error } = await client.auth.signInWithOtp({
        email,
        options: { shouldCreateUser: mode === "register" },
      });
      if (error) throw error;
      pendingEmail = email;
      pendingPassword = password;
      form.hidden = true;
      verifyForm.hidden = false;
      verifyAction.textContent = mode === "register"
        ? text("验证并注册", "Verify & register")
        : text("验证并设置密码", "Verify & set password");
      setStatus(text("验证码已发送，请检查邮箱。", "Verification code sent. Check your email."));
      root.querySelector("#loginToken")?.focus();
    } catch (error) {
      setStatus(error?.message || text("邮箱登录失败。", "Email sign-in failed."), true);
    } finally {
      setBusy(button, false);
    }
  });
  verifyForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!consent?.allowed()) return setStatus(text("请先阅读并同意用户协议和隐私政策。", "Please agree to the Terms and Privacy Policy first."), true);
    const button = event.submitter || verifyAction;
    setBusy(button, true);
    try {
      const token = String(new FormData(event.currentTarget).get("token") || "").replace(/\s/g, "");
      const { data, error } = await client.auth.verifyOtp({ email: pendingEmail, token, type: "email" });
      if (error) throw error;
      if (!data.session) throw new Error(text("登录会话未建立。", "The sign-in session was not created."));
      const updated = await client.auth.updateUser({ password: pendingPassword });
      if (updated.error) throw updated.error;
      remember(pendingEmail);
      await onSession(data.session);
    } catch (error) {
      setStatus(error?.message || text("验证码验证失败。", "Verification failed."), true);
    } finally {
      setBusy(button, false);
    }
  });
  updateMode("login");
  return { setMode: updateMode };
}

export function bindLoginShowcase(root) {
  const slides = [...root.querySelectorAll("[data-login-slide]")];
  const controls = [...root.querySelectorAll("[data-login-slide-to]")];
  if (slides.length < 2 || slides.length !== controls.length) return () => {};
  let active = 0;
  let timer = null;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const show = (index) => {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const selected = slideIndex === active;
      slide.hidden = !selected;
      slide.classList.toggle("is-active", selected);
    });
    controls.forEach((control, controlIndex) => {
      const selected = controlIndex === active;
      control.classList.toggle("is-active", selected);
      control.setAttribute("aria-pressed", String(selected));
    });
  };
  const stop = () => {
    if (timer) clearInterval(timer);
    timer = null;
  };
  const start = () => {
    stop();
    if (!reducedMotion) timer = setInterval(() => show(active + 1), 5200);
  };
  controls.forEach((control) => control.addEventListener("click", () => {
    show(Number(control.dataset.loginSlideTo));
    start();
  }));
  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", start);
  start();
  return stop;
}
