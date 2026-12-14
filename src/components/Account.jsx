import { useState, useRef } from "react";
export default function Account({ account }) {
  const { user, request, busy, error, clear } = account;
  const dialog = useRef(null);
  const [register, setRegister] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (await request(user ? "logout" : register ? "register" : "login", data))
      dialog.current.close();
  }
  const title = user ? "حسابي" : register ? "إنشاء حساب" : "تسجيل الدخول";
  return (
    <>
      <button
        className="flex items-center gap-2 rounded-full border border-gold/50 text-gold px-4 py-2 text-sm font-bold hover:bg-gold/10"
        disabled={busy}
        onClick={() => {
          clear();
          setRegister(false);
          dialog.current.showModal();
        }}
      >
        <span className="material-symbols-outlined">person</span>
        {user?.name ? "مرحبًا " + user.name : user ? "حسابي" : "تسجيل الدخول"}
      </button>
      <dialog
        ref={dialog}
        className="m-auto w-[min(390px,92vw)] p-7 rounded-2xl bg-panel border border-line text-ink backdrop:bg-black/75"
        onClose={(e) => e.target.querySelector("form").reset()}
      >
        <form onSubmit={submit} className="grid gap-5">
          <div className="flex justify-between">
            <h2 className="text-2xl font-bold">{title}</h2>
            <button
              type="button"
              aria-label="إغلاق"
              onClick={() => dialog.current.close()}
            >
              ✕
            </button>
          </div>
          {user ? (
            <>
              <p className="break-all">{user.email}</p>
              <a
                className="text-gold"
                href="/?favorites=1#planets"
                onClick={() => dialog.current.close()}
              >
                المفضلة ({user.favorites.length})
              </a>
            </>
          ) : (
            <>
              <label>
                البريد الإلكتروني
                <input
                  autoComplete="email"
                  dir="ltr"
                  type="email"
                  name="email"
                  required
                />
              </label>
              <label>
                كلمة المرور
                <input
                  autoComplete={register ? "new-password" : "current-password"}
                  dir="ltr"
                  type="password"
                  minLength="8"
                  name="password"
                  required
                />
                <small>٨ أحرف على الأقل</small>
              </label>
            </>
          )}
          {error && (
            <p role="alert" className="text-red-300">
              {error}
            </p>
          )}
          <button disabled={busy} className="goldButton">
            {user ? "تسجيل الخروج" : title}
          </button>
          {!user && (
            <button
              type="button"
              className="text-gold"
              onClick={() => {
                clear();
                setRegister(!register);
              }}
            >
              {register ? "لديّ حساب بالفعل" : "إنشاء حساب جديد"}
            </button>
          )}
        </form>
      </dialog>
    </>
  );
}
