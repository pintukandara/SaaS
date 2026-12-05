import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, LoaderCircle, X } from "lucide-react";
import api from "../api/axios";
import Brand from "../components/LandingPage/Brand";

const inputClasses = `block w-full rounded-lg border border-[#dce0e9] bg-white px-3.5 py-2.5
  text-base text-[#17212f] outline-none placeholder:text-[#89909b] focus:border-[#6d28d9]
  focus:ring-2 focus:ring-[#6d28d9]/15 aria-invalid:border-red-500`;

export default function Register() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    organisation_name: "",
    username: "",
    email: "",
    password: "",
    password2: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [registered, setRegistered] = useState(false);
  const dialogRef = useRef(null);
  const requestRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    const body = document.body;
    const alreadyLocked = body.classList.contains("overflow-hidden");

    // The native dialog keeps keyboard focus inside and makes the landing page inactive.
    dialog.showModal();
    dialog.querySelector("input")?.focus({ preventScroll: true });
    body.classList.add("overflow-hidden");

    return () => {
      requestRef.current?.abort();
      dialog.close();
      if (!alreadyLocked) {
        body.classList.remove("overflow-hidden");
      }
      if (opener?.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, []);

  useEffect(() => {
    if (registered) {
      dialogRef.current.querySelector('a[href="/login"]')?.focus({ preventScroll: true });
    }
  }, [registered]);

  function closeModal() {
    navigate("/", { replace: true });
  }

  function handleCancel(event) {
    event.preventDefault();
    closeModal();
  }

  function handleBackdropClick(event) {
    if (event.target !== event.currentTarget) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const clickedOutside = event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom;

    if (clickedOutside) closeModal();
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setFieldErrors((previous) => ({ ...previous, [name]: "" }));
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;

    setError("");
    setFieldErrors({});

    if (formData.password !== formData.password2) {
      setFieldErrors({ password2: "Passwords don’t match." });
      event.currentTarget.elements.password2.focus();
      return;
    }

    // Registration accepts form data, including when there is no file upload.
    const submitData = new FormData(event.currentTarget);
    const controller = new AbortController();
    requestRef.current = controller;
    setLoading(true);

    try {
      await api.post("/auth/register/", submitData, { signal: controller.signal });
      if (!controller.signal.aborted) {
        setRegistered(true);
        setFormData({
          first_name: "",
          last_name: "",
          organisation_name: "",
          username: "",
          email: "",
          password: "",
          password2: "",
        });
      }
    } catch (requestError) {
      if (controller.signal.aborted) return;

      const data = requestError.response?.data;
      const nextErrors = {};

      if (data && typeof data === "object") {
        for (const fieldName of Object.keys(formData)) {
          if (data[fieldName]) {
            nextErrors[fieldName] = Array.isArray(data[fieldName])
              ? data[fieldName].join(" ")
              : String(data[fieldName]);
          }
        }
      }

      if (Object.keys(nextErrors).length) {
        setFieldErrors(nextErrors);
        setError("Please check the details below.");
      } else if (typeof data?.detail === "string") {
        setError(data.detail);
      } else if (Array.isArray(data?.non_field_errors)) {
        setError(data.non_field_errors.join(" "));
      } else {
        setError("We couldn’t create your workspace. Please try again.");
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="registration-title"
      aria-describedby="registration-description"
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-lg
        translate-y-0 overflow-y-auto overscroll-contain rounded-xl bg-white p-0
        font-[Arial,Helvetica,sans-serif] text-base leading-normal text-[#17212f] opacity-100 shadow-xl
        transition-[opacity,translate] duration-200 ease-out starting:translate-y-3 starting:opacity-0
        backdrop:bg-black/30 backdrop:backdrop-blur-sm backdrop:transition-opacity backdrop:duration-200
        starting:backdrop:opacity-0 motion-reduce:transition-none motion-reduce:starting:translate-y-0
        motion-reduce:backdrop:transition-none"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between bg-white px-6 pt-5 pb-4 sm:px-8">
        <Brand size="small" />
        <button
          type="button"
          aria-label="Close registration"
          className="flex size-11 cursor-pointer items-center justify-center rounded-lg text-[#5d6574]
            hover:bg-[#f6f7fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d28d9]"
          onClick={closeModal}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="px-6 pt-1 pb-6 sm:px-8 sm:pb-8">
        <h2 id="registration-title" className="text-2xl font-bold tracking-tight sm:text-[28px]">
          {registered ? "Workspace created" : "Create your workspace"}
        </h2>
        <p id="registration-description" className="mt-2 text-sm leading-6 text-[#5d6574]">
          {registered ? "Your account is ready. Sign in to get started." : "Set up your account and organisation."}
        </p>

        {registered ? (
          <div className="mt-6">
            <p className="text-sm text-[#5d6574]" role="status">Your workspace was created successfully.</p>
            <Link
              to="/login"
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg
                bg-[#6d28d9] px-4 py-3 text-sm font-semibold text-white hover:bg-[#5620b0]
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d28d9]"
            >
              Sign in to your workspace <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <form className="mt-6" onSubmit={handleSubmit} aria-busy={loading}>
            {error && (
              <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                {error}
              </p>
            )}

            <fieldset className="space-y-4 disabled:opacity-70" disabled={loading}>
              <legend className="sr-only">Account and organisation details</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="register-first-name" className="mb-1.5 block text-sm font-medium">
                    First name <span className="font-normal text-[#5d6574]">(optional)</span>
                  </label>
                  <input
                    id="register-first-name"
                    name="first_name"
                    autoComplete="given-name"
                    value={formData.first_name}
                    onChange={handleChange}
                    className={inputClasses}
                    aria-invalid={Boolean(fieldErrors.first_name)}
                    aria-describedby={fieldErrors.first_name ? "first-name-error" : undefined}
                  />
                  {fieldErrors.first_name && (
                    <p id="first-name-error" className="mt-1.5 text-sm text-red-700">{fieldErrors.first_name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="register-last-name" className="mb-1.5 block text-sm font-medium">
                    Last name <span className="font-normal text-[#5d6574]">(optional)</span>
                  </label>
                  <input
                    id="register-last-name"
                    name="last_name"
                    autoComplete="family-name"
                    value={formData.last_name}
                    onChange={handleChange}
                    className={inputClasses}
                    aria-invalid={Boolean(fieldErrors.last_name)}
                    aria-describedby={fieldErrors.last_name ? "last-name-error" : undefined}
                  />
                  {fieldErrors.last_name && (
                    <p id="last-name-error" className="mt-1.5 text-sm text-red-700">{fieldErrors.last_name}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="register-organisation" className="mb-1.5 block text-sm font-medium">Organisation name</label>
                <input
                  id="register-organisation"
                  name="organisation_name"
                  autoComplete="organization"
                  required
                  placeholder="Your organisation"
                  value={formData.organisation_name}
                  onChange={handleChange}
                  className={inputClasses}
                  aria-invalid={Boolean(fieldErrors.organisation_name)}
                  aria-describedby={fieldErrors.organisation_name ? "organisation-hint organisation-error" : "organisation-hint"}
                />
                <p id="organisation-hint" className="mt-1.5 text-xs leading-5 text-[#5d6574]">You’ll be the owner of this organisation.</p>
                {fieldErrors.organisation_name && (
                  <p id="organisation-error" className="mt-1.5 text-sm text-red-700">{fieldErrors.organisation_name}</p>
                )}
              </div>

              <div>
                <label htmlFor="register-username" className="mb-1.5 block text-sm font-medium">Username</label>
                <input
                  id="register-username"
                  name="username"
                  autoComplete="username"
                  required
                  placeholder="Choose a username"
                  value={formData.username}
                  onChange={handleChange}
                  className={inputClasses}
                  aria-invalid={Boolean(fieldErrors.username)}
                  aria-describedby={fieldErrors.username ? "username-error" : undefined}
                />
                {fieldErrors.username && (
                  <p id="username-error" className="mt-1.5 text-sm text-red-700">{fieldErrors.username}</p>
                )}
              </div>

              <div>
                <label htmlFor="register-email" className="mb-1.5 block text-sm font-medium">Email</label>
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClasses}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "email-error" : undefined}
                />
                {fieldErrors.email && (
                  <p id="email-error" className="mt-1.5 text-sm text-red-700">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="register-password" className="mb-1.5 block text-sm font-medium">Password</label>
                <div className="relative">
                  <input
                    id="register-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    minLength={6}
                    value={formData.password}
                    onChange={handleChange}
                    className={`${inputClasses} pr-20`}
                    aria-invalid={Boolean(fieldErrors.password)}
                    aria-describedby={fieldErrors.password ? "password-hint password-error" : "password-hint"}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-1 min-w-16 cursor-pointer rounded-md px-3 text-sm
                      font-medium text-[#6d28d9] focus-visible:outline-2 focus-visible:outline-[#6d28d9]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((previous) => !previous)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                <p id="password-hint" className="mt-1.5 text-xs leading-5 text-[#5d6574]">At least 6 characters.</p>
                {fieldErrors.password && (
                  <p id="password-error" className="mt-1.5 text-sm text-red-700">{fieldErrors.password}</p>
                )}
              </div>

              <div>
                <label htmlFor="register-password-confirmation" className="mb-1.5 block text-sm font-medium">Confirm password</label>
                <input
                  id="register-password-confirmation"
                  name="password2"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={formData.password2}
                  onChange={handleChange}
                  className={inputClasses}
                  aria-invalid={Boolean(fieldErrors.password2)}
                  aria-describedby={fieldErrors.password2 ? "password-confirmation-error" : undefined}
                />
                {fieldErrors.password2 && (
                  <p id="password-confirmation-error" className="mt-1.5 text-sm text-red-700">{fieldErrors.password2}</p>
                )}
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2
                  rounded-lg bg-[#6d28d9] px-4 py-3 text-sm font-semibold text-white transition-colors
                  hover:bg-[#5620b0] focus-visible:outline-2 focus-visible:outline-offset-2
                  focus-visible:outline-[#6d28d9] disabled:cursor-wait motion-reduce:transition-none"
              >
                {loading ? <LoaderCircle className="animate-spin motion-reduce:animate-none" size={18} aria-hidden="true" /> : null}
                {loading ? "Creating workspace…" : "Create workspace"}
              </button>
            </fieldset>

            <p className="mt-5 text-center text-sm text-[#5d6574]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-[#6d28d9] underline-offset-4 hover:underline
                  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d28d9]"
              >
                Sign in
              </Link>
            </p>
          </form>
        )}
      </div>
    </dialog>
  );
}
