import React from 'react';

const Signup: React.FC = () => {
    return (
        <div className="relative w-full bg-charcoal text-white min-h-screen flex flex-col justify-center py-8 lg:py-12 px-6 lg:px-12 overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg className="absolute h-full w-full top-0 left-0" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <path d="M0 100 C 20 0 50 0 100 100 Z" fill="none" stroke="white" strokeWidth="0.3"></path>
                    <path d="M0 100 C 30 20 60 20 100 100 Z" fill="none" stroke="white" strokeWidth="0.3"></path>
                    <path d="M0 100 C 40 40 70 40 100 100 Z" fill="none" stroke="white" strokeWidth="0.3"></path>
                </svg>
                <svg className="absolute w-full h-full top-0 right-0 opacity-40" fill="none" viewBox="0 0 1440 900" xmlns="http://www.w3.org/2000/svg">
                    <path d="M-100 600 C 200 400, 600 800, 900 200" stroke="white" strokeDasharray="8 8" strokeWidth="0.5"></path>
                    <path d="M1200 -100 C 1100 300, 1300 600, 1600 800" stroke="white" strokeOpacity="0.5" strokeWidth="0.5"></path>
                    <circle cx="10%" cy="20%" fill="none" r="50" stroke="white" strokeOpacity="0.3" strokeWidth="0.5"></circle>
                    <rect fill="none" height="60" stroke="white" strokeOpacity="0.3" strokeWidth="0.5" transform="rotate(45 1200 800)" width="60" x="1200" y="800"></rect>
                    <path d="M50 50 L 100 100 M 100 50 L 50 100" stroke="white" strokeOpacity="0.2" strokeWidth="1" transform="translate(100 800) scale(0.5)"></path>
                </svg>
            </div>
            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
                <div className="lg:w-1/2 text-left flex flex-col justify-center h-full">
                    <a href="/" onClick={(e) => { e.preventDefault(); window.history.pushState(null, '', '/'); window.dispatchEvent(new PopStateEvent('popstate')); }} className="flex items-center justify-start gap-2 mb-8 hover:opacity-80 transition-opacity">
                        <div className="w-8 h-8 bg-brand-green flex items-center justify-center text-charcoal font-bold text-xl">S</div>
                        <span className="font-bold text-xl tracking-tight text-white">Simple</span>
                    </a>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-balance leading-[1.1]">
                        Build Sales <br/><span className="text-brand-green">Machine</span>
                    </h1>
                    <p className="text-lg md:text-2xl text-gray-300 mb-8 max-w-xl">Used daily by <span className="text-brand-green font-bold">more than 1000+</span> companies</p>
                    <div className="hidden lg:flex flex-col gap-4 mt-8 w-full max-w-lg">
                        <div className="bg-dark-card/50 backdrop-blur-sm border border-gray-700 p-4 w-full">
                            <p className="text-sm text-gray-300 mb-3 italic">"Simple has saved us a lot of time in reaching new potential customers and it has been surprising how easy it has been."</p>
                            <div className="flex items-center gap-3">
                                <img alt="User" className="w-8 h-8 rounded-full object-cover border border-brand-green" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVRel2lbiNY64QcpWJ5TAbmLI2d3KQBfWmlAuhSytanys1nBt771znCaQu378JHQbspPNKa4HPyZ8NGGqxHBl9YKaF7SDnhIWjHNjL641RyhUbkSLvLCYxLrwmMKEXNkx09gH_bWiy2sT7F8S6namTLlCRMCevBEnliGZHKjJXTxTStYJc9Gv_fC1WQV3qFeZf02JflnHrZxCwLZ_b9Cntvwky5UAUvDtaPEelg4kBJKaySkWWxkJgOCWdd2nnO79ETGQIhnPIDw"/>
                                <div>
                                    <h4 className="font-bold text-white text-xs">Sari Parantainen</h4>
                                    <p className="text-[10px] text-gray-400">Founder, Aarna Marketing</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-dark-card/50 backdrop-blur-sm border border-gray-700 p-4 w-full translate-x-8">
                            <p className="text-sm text-gray-300 mb-3 italic">"With the help of Simple's automation, we gained renewed momentum and substantial revenue growth."</p>
                            <div className="flex items-center gap-3">
                                <img alt="User" className="w-8 h-8 rounded-full object-cover border border-brand-green" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe2jwglXtgyHGgva6BWw7g1Jvb7SqPIS4CBMPk58T3BkkORo6gv3HNcrwJrhRejT9RS6BkCjc0JyA4miDa5mjF3f8MyAgPBypMuEFtgsXYV5RMf0rtIWtUus3uNcOQEMmpkhAQ0VicQCyVik5sQOEEA0cbRp1eBUgDR7kjNY2NcT2qu31NkcQ6ui8xhMNwZYYj3THyxy0gamc53RrLozSCle40j0TmdZbcf9pOzLisypK9EaIJNeZ6vFMuqO0vyvASlU-6imDyTw"/>
                                <div>
                                    <h4 className="font-bold text-white text-xs">Miika Toivonen</h4>
                                    <p className="text-[10px] text-gray-400">CEO, TechFlow</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-full lg:w-5/12 flex flex-col items-center lg:items-end justify-center">
                    <div className="w-full max-w-md bg-white dark:bg-surface-dark p-8 md:p-10 shadow-2xl border border-gray-200 dark:border-gray-700 rounded-none relative">
                        <div className="absolute -top-2 -right-2 w-16 h-16 border-t-4 border-r-4 border-brand-green z-0"></div>
                        <div className="relative z-10">
                            <div className="text-left mb-8">
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">Create your account</h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Start building your sales machine today.
                                </p>
                            </div>
                            <form className="space-y-5">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-900 dark:text-white mb-1.5" htmlFor="email-address">Email</label>
                                        <input autoComplete="email" className="appearance-none relative block w-full px-4 py-3.5 border border-gray-300 dark:border-gray-600 placeholder-gray-400 text-gray-900 dark:text-white rounded-none focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green sm:text-sm bg-gray-50 dark:bg-black/20" id="email-address" name="email" placeholder="name@company.com" required type="email"/>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-900 dark:text-white mb-1.5" htmlFor="password">Password</label>
                                        <input autoComplete="new-password" className="appearance-none relative block w-full px-4 py-3.5 border border-gray-300 dark:border-gray-600 placeholder-gray-400 text-gray-900 dark:text-white rounded-none focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green sm:text-sm bg-gray-50 dark:bg-black/20" id="password" name="password" placeholder="Create a password" required type="password"/>
                                    </div>
                                </div>
                                <div className="flex items-start mt-2">
                                    <div className="flex items-center h-5">
                                        <input className="h-4 w-4 text-brand-green focus:ring-brand-green border-gray-300 rounded-none bg-transparent" id="terms" name="terms" type="checkbox"/>
                                    </div>
                                    <div className="ml-2 text-sm">
                                        <label className="font-medium text-gray-700 dark:text-gray-300" htmlFor="terms">I agree to the <a className="text-brand-green hover:underline" href="#">Terms</a> and <a className="text-brand-green hover:underline" href="#">Privacy Policy</a>.</label>
                                    </div>
                                </div>
                                <div className="pt-2 space-y-4">
                                    <button className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent text-base font-bold text-charcoal bg-brand-green hover:bg-green-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green transition-all duration-200 shadow-[4px_4px_0px_0px_#363537] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#363537] dark:hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] border-2 border-charcoal dark:border-white" type="submit">
                                        Create Account
                                    </button>
                                    <div className="relative">
                                        <div className="absolute inset-0 flex items-center">
                                            <div className="w-full border-t border-gray-300 dark:border-gray-700"></div>
                                        </div>
                                        <div className="relative flex justify-center text-sm">
                                            <span className="px-2 bg-white dark:bg-surface-dark text-gray-500">Or continue with</span>
                                        </div>
                                    </div>
                                    <button className="w-full flex justify-center items-center py-3.5 px-4 border-2 border-gray-300 dark:border-gray-600 text-base font-bold text-gray-700 dark:text-white bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all duration-200" type="button">
                                        <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                                        </svg>
                                        Continue with Google
                                    </button>
                                </div>
                            </form>
                            <div className="text-center mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Already have an account? 
                                    <button className="font-bold text-brand-green hover:text-green-400 hover:underline transition-colors ml-1" type="button">Log in</button>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="lg:hidden w-full py-12 px-6 bg-charcoal">
                <div className="flex flex-col gap-6">
                    <div className="bg-dark-card/50 border border-gray-700 p-6">
                        <p className="text-gray-300 mb-4 italic">"Simple has saved us a lot of time in reaching new potential customers and it has been surprising how easy it has been."</p>
                        <div className="flex items-center gap-3">
                            <img alt="User" className="w-10 h-10 rounded-full object-cover border border-brand-green" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVRel2lbiNY64QcpWJ5TAbmLI2d3KQBfWmlAuhSytanys1nBt771znCaQu378JHQbspPNKa4HPyZ8NGGqxHBl9YKaF7SDnhIWjHNjL641RyhUbkSLvLCYxLrwmMKEXNkx09gH_bWiy2sT7F8S6namTLlCRMCevBEnliGZHKjJXTxTStYJc9Gv_fC1WQV3qFeZf02JflnHrZxCwLZ_b9Cntvwky5UAUvDtaPEelg4kBJKaySkWWxkJgOCWdd2nnO79ETGQIhnPIDw"/>
                            <div>
                                <h4 className="font-bold text-white text-sm">Sari Parantainen</h4>
                                <p className="text-xs text-gray-400">Founder, Aarna Marketing</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-dark-card/50 border border-gray-700 p-6">
                        <p className="text-gray-300 mb-4 italic">"With the help of Simple's automation, we gained renewed momentum and substantial revenue growth."</p>
                        <div className="flex items-center gap-3">
                            <img alt="User" className="w-10 h-10 rounded-full object-cover border border-brand-green" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe2jwglXtgyHGgva6BWw7g1Jvb7SqPIS4CBMPk58T3BkkORo6gv3HNcrwJrhRejT9RS6BkCjc0JyA4miDa5mjF3f8MyAgPBypMuEFtgsXYV5RMf0rtIWtUus3uNcOQEMmpkhAQ0VicQCyVik5sQOEEA0cbRp1eBUgDR7kjNY2NcT2qu31NkcQ6ui8xhMNwZYYj3THyxy0gamc53RrLozSCle40j0TmdZbcf9pOzLisypK9EaIJNeZ6vFMuqO0vyvASlU-6imDyTw"/>
                            <div>
                                <h4 className="font-bold text-white text-sm">Miika Toivonen</h4>
                                <p className="text-xs text-gray-400">CEO, TechFlow</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <footer className="w-full py-4 bg-charcoal border-t border-gray-800 text-gray-500 text-xs text-center px-6">
                <p>© 2026 Simple Inc. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Signup;