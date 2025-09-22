export default function Login() {
  return (
    <>
      <div id="loginPage" className="min-h-screen bg-gray-50 text-gray-800">
        <div className="mx-auto max-w-md p-6">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-2 flex items-center justify-center gap-2 text-sky-700">
              <i className="fas fa-bicycle text-2xl" />
              <h1 className="text-2xl font-semibold">Divvy Route Optimizer</h1>
            </div>
            <p className="login-subtitle text-sm text-gray-500">Van Driver Portal</p>
          </div>

          <form id="loginForm" className="space-y-4 rounded-2xl bg-white p-6 shadow">
            <div className="flex flex-col gap-1">
              <label htmlFor="employeeId" className="text-sm font-medium text-gray-700">
                Employee ID
              </label>
              <input
                type="text"
                id="employeeId"
                name="employeeId"
                required
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="password" className="text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                required
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
            >
              <span className="btn-text">Sign In</span>
              <div className="loading-spinner hidden">
                <i className="fas fa-spinner fa-spin" />
              </div>
            </button>
          </form>

          <div className="login-footer mt-6 text-center">
            <p id="loadingStatus" className="mx-auto inline-block rounded-md bg-cyan-100 px-3 py-2 text-sm text-cyan-800">
              Loading system data...
            </p>
            <div id="mapsStatus" className="mt-2 text-xs text-gray-600">
              <i className="fas fa-spinner fa-spin" /> Initializing Google Maps...
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

