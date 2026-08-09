function LoginPage() {
  return (
    <main className="flex min-h-screen w-full">
      {/* Left Panel (Visual) */}
      {/* TODO: swap the Unsplash placeholder and wordmark for real brand assets */}
      <section
        aria-hidden="true"
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2070')",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-semibold tracking-widest text-white/80">
            MOON ESQUADRIAS
          </span>
        </div>
      </section>

      {/* Right Panel (Login Form) */}
      <section className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-24 bg-brand-charcoal">
        <div className="w-full max-w-md space-y-10">
          {/* Branding and Header */}
          <header className="text-center lg:text-left space-y-6">
            <div className="flex justify-center lg:justify-start">
              <span className="text-2xl font-bold tracking-tight text-white">
                Moon <span className="text-brand-purple">Esquadrias</span>
              </span>
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-white">Welcome Back</h1>
              <p className="mt-2 text-slate-400 text-lg">Please sign in to your account.</p>
            </div>
          </header>

          <form className="space-y-6" method="POST" action="#">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-brand-purple" htmlFor="email">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-brand-purple/70" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <input
                  className="block w-full pl-10 bg-transparent border-0 border-b-2 border-brand-border focus:border-brand-purple focus:ring-0 text-white placeholder-slate-600 transition-colors py-3"
                  id="email"
                  name="email"
                  placeholder="name@company.com"
                  required
                  type="email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-brand-purple" htmlFor="password">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-brand-purple/70" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <input
                  className="block w-full pl-10 bg-transparent border-0 border-b-2 border-brand-border focus:border-brand-purple focus:ring-0 text-white transition-colors py-3"
                  id="password"
                  name="password"
                  required
                  type="password"
                />
              </div>
            </div>

            {/* Options */}
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center">
                <input
                  className="h-4 w-4 rounded-sm bg-brand-charcoal border-brand-purple text-brand-purple focus:ring-brand-purple focus:ring-offset-brand-charcoal"
                  id="remember_me"
                  name="remember_me"
                  type="checkbox"
                />
                <label className="ml-2 block text-slate-300" htmlFor="remember_me">
                  Remember me
                </label>
              </div>
              <div className="text-sm">
                <a className="font-medium text-slate-300 hover:text-brand-purple transition-colors" href="#">
                  Forgot password?
                </a>
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button
                className="glow-purple w-full flex justify-center py-4 px-4 border border-transparent rounded-full text-lg font-semibold text-white bg-brand-purple hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-purple focus:ring-offset-brand-charcoal transition-all"
                type="submit"
              >
                Sign In
              </button>
            </div>
          </form>

          {/* Social Login */}
          <div className="mt-10">
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-brand-border" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-brand-charcoal text-slate-400">Or sign in with</span>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <button className="w-full inline-flex justify-center items-center space-x-2 py-3 px-4 rounded-full border border-brand-border bg-transparent text-white hover:bg-brand-surface transition-colors">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                <span>Google</span>
              </button>
              <button className="w-full inline-flex justify-center items-center space-x-2 py-3 px-4 rounded-full border border-brand-border bg-transparent text-white hover:bg-brand-surface transition-colors">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.152 6.896c-.694 0-1.31.351-1.687.351-.373 0-.895-.356-1.504-.356-1.939 0-3.513 1.57-3.513 3.537 0 2.451 1.715 4.714 3.414 4.714.422 0 .81-.141 1.185-.141.345 0 .72.141 1.185.141 2.106 0 3.521-2.133 3.521-3.507 0-.05-.003-.103-.01-.154-1.346-.403-2.313-1.698-2.313-3.21 0-.63.166-1.226.459-1.745-.457-.183-.956-.291-1.479-.291-.258 0-.505.027-.743.07-.112-2.134 1.254-3.564 3.012-3.564 1.758 0 3.125 1.43 3.012 3.564-.238-.043-.485-.07-.743-.07z" />
                </svg>
                <span>Apple</span>
              </button>
            </div>
          </div>

          <footer className="text-center pt-4">
            <p className="text-slate-500 text-sm">
              Don&apos;t have an account?{' '}
              <a className="text-brand-purple font-semibold hover:underline" href="#">
                Request Access
              </a>
            </p>
            <div className="mt-6 flex justify-center space-x-4 text-xs text-slate-600">
              <a className="hover:text-brand-purple transition-colors" href="#">
                Terms of Service
              </a>
              <span className="text-slate-700">•</span>
              <a className="hover:text-brand-purple transition-colors" href="#">
                Privacy Policy
              </a>
            </div>
          </footer>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
