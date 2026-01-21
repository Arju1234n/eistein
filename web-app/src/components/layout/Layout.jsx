import Navbar from './Navbar';

export default function Layout({ children }) {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">
                {children}
            </main>
            <footer className="py-8 bg-white/50 backdrop-blur-sm mt-12 text-center text-gray-600 border-t border-indigo-100/50">
                <div className="container mx-auto px-4">
                    <p>© {new Date().getFullYear()} Made with ❤️ for Eistein</p>
                </div>
            </footer>
        </div>
    );
}
