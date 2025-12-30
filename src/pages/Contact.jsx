import ScrollReveal from '../components/reactbits/ScrollReveal/ScrollReveal';

const Contact = () => {
    return (
        <div className="px-3 md:px-8 py-6 md:py-16 max-w-xl mx-auto w-full">
            <ScrollReveal className="text-center space-y-4 md:space-y-8">
                <div className="space-y-2 md:space-y-4">
                    <h2 className="text-2xl md:text-5xl font-bold text-gray-900 dark:text-white">
                        Let's Work <span className="text-primary">Together</span>
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-xs md:text-lg">
                        Have a project in mind? I'd love to hear about it.
                    </p>
                </div>

                <form className="space-y-4 md:space-y-6 text-left bg-white dark:bg-gray-800 p-4 md:p-8 rounded-xl md:rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
                        <div className="space-y-1 md:space-y-2">
                            <label htmlFor="name" className="text-xs md:text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                            <input
                                type="text"
                                id="name"
                                className="w-full px-3 py-2 md:px-4 md:py-3 rounded-lg md:rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-xs md:text-sm"
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="space-y-1 md:space-y-2">
                            <label htmlFor="email" className="text-xs md:text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                            <input
                                type="email"
                                id="email"
                                className="w-full px-3 py-2 md:px-4 md:py-3 rounded-lg md:rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-xs md:text-sm"
                                placeholder="john@example.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-1 md:space-y-2">
                        <label htmlFor="message" className="text-xs md:text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                        <textarea
                            id="message"
                            rows="3"
                            className="w-full px-3 py-2 md:px-4 md:py-3 rounded-lg md:rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none text-xs md:text-sm"
                            placeholder="Tell me about your project..."
                        ></textarea>
                    </div>

                    <button
                        type="button"
                        className="w-full py-2.5 md:py-4 rounded-lg md:rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-sm md:text-lg shadow-lg shadow-primary/25 transition-all active:scale-[0.98]"
                    >
                        Send Message
                    </button>
                </form>
            </ScrollReveal>
        </div>
    );
};

export default Contact;
