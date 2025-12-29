import React from 'react';
import ScrollReveal from '../components/reactbits/ScrollReveal/ScrollReveal';

const Contact = () => {
    return (
        <div className="px-4 md:px-8 py-10 md:py-16 max-w-xl mx-auto w-full">
            <ScrollReveal className="text-center space-y-8">
                <div className="space-y-4">
                    <h2 className="text-2xl md:text-5xl font-bold text-gray-900 dark:text-white">
                        Let's Work <span className="text-primary">Together</span>
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-sm md:text-lg">
                        Have a project in mind? I'd love to hear about it. Send me a message and let's create something amazing.
                    </p>
                </div>

                <form className="space-y-6 text-left bg-white dark:bg-gray-800 p-5 md:p-8 rounded-2xl md:rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                            <input
                                type="text"
                                id="name"
                                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm"
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                            <input
                                type="email"
                                id="email"
                                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm"
                                placeholder="john@example.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                        <textarea
                            id="message"
                            rows="4"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none text-sm"
                            placeholder="Tell me about your project..."
                        ></textarea>
                    </div>

                    <button
                        type="button"
                        className="w-full py-3 md:py-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-base md:text-lg shadow-lg shadow-primary/25 transition-all active:scale-[0.98]"
                    >
                        Send Message
                    </button>
                </form>
            </ScrollReveal>
        </div>
    );
};

export default Contact;
