import React from 'react';

function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <p className="text-base text-slate-600 dark:text-slate-400">
            Contact us at: <a href="mailto:bethany@willowmecreations.com" className="underline hover:text-slate-900 dark:hover:text-white">contact@willowmecreations.com</a>
          </p>
        </div>
        <div className="mt-8">
          <p className="text-center text-base text-slate-500">
            &copy; {new Date().getFullYear()} WillowMeCreations. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;