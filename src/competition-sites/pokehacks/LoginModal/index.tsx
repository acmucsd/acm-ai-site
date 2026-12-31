import { FormEvent, useContext, useEffect, useRef, useState } from 'react';
import { getUserFromToken, loginUser } from '../../../actions/auth';
import UserContext from '../../../UserContext';
import './index.less';

export default function LoginModal({
  open,
  onClose,
  mainSite,
}: {
  open: boolean;
  onClose: () => void;
  mainSite: string;
}) {
  const { setUser } = useContext(UserContext);
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const usernameInput = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const el = dialog.current;
    if (open && !el?.open) {
      el?.showModal();
      // showModal focuses the first link or field, which is the ACM AI link in the title.
      // it would pick an autofocus field instead, but React's autoFocus never sets that attribute
      usernameInput.current?.focus();
    }
    if (!open && el?.open) el.close();
  }, [open]);

  // the dialog fires close however it closes, including Esc, the Close button and logging in,
  // so resetting here covers every way out and keeps the parent's open state in sync
  const handleClose = () => {
    form.current?.reset();
    setError('');
    onClose();
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const username = fields.get('username') as string;
    const password = fields.get('password') as string;
    setError('');
    setBusy(true);
    loginUser({ username, password }, { toast: false })
      .then((token) => {
        setUser(getUserFromToken(token as string));
        dialog.current?.close();
      })
      .catch((err) =>
        setError(err.response?.data?.error?.message ?? 'Something went wrong')
      )
      .finally(() => setBusy(false));
  };

  // after signing up, the main site's register page logs people in and sends them back here
  const signUp = `${mainSite}/register?redirect=${encodeURIComponent(
    window.location.href
  )}`;

  return (
    <dialog ref={dialog} className="pxPanel LoginModal" onClose={handleClose}>
      <form ref={form} className="loginForm" onSubmit={submit}>
        <h2 className="loginTitle">
          Log in with your{' '}
          <a href={`${mainSite}/`} target="_blank" rel="noopener noreferrer">
            ACM AI
          </a>{' '}
          account
        </h2>
        <label className="pxField">
          Username
          <input
            ref={usernameInput}
            className="pxInput"
            name="username"
            placeholder="Your ACM AI account username"
            autoComplete="username"
            required
          />
        </label>
        <label className="pxField">
          Password
          <input
            className="pxInput"
            name="password"
            type="password"
            placeholder="Your ACM AI account password"
            autoComplete="current-password"
            required
          />
        </label>
        {error && (
          <p className="loginError" role="alert">
            {error}
          </p>
        )}
        <button className="pxBtn" disabled={busy}>
          Log in
        </button>
      </form>
      <div className="loginMenu">
        <a className="cursorLink" href={signUp}>
          New? Sign up for an ACM AI account
        </a>
        <a className="cursorLink" href={`${mainSite}/requestreset`}>
          Forgot password?
        </a>
        {/* submitting a method="dialog" form closes the dialog, so this button needs no click handler */}
        <form method="dialog">
          <button className="cursorLink">Close</button>
        </form>
      </div>
    </dialog>
  );
}
