import { useState, useEffect, useRef } from 'react';
import { auth, googleProvider, db } from '../firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import {
    collection,
    addDoc,
    query,
    orderBy,
    onSnapshot,
    deleteDoc,
    doc,
    serverTimestamp
} from 'firebase/firestore';
import ScrollReveal from './reactbits/ScrollReveal/ScrollReveal';

const Comments = () => {
    const [user, setUser] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const messagesContainerRef = useRef(null);

    const scrollToBottom = () => {
        if (messagesContainerRef.current) {
            messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
        }
    };

    // Auth state listener
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    // Comments listener
    useEffect(() => {
        const q = query(collection(db, 'comments'), orderBy('createdAt', 'asc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const commentsData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setComments(commentsData);
            setLoading(false);
            setTimeout(scrollToBottom, 100);
        });
        return () => unsubscribe();
    }, []);

    const handleGoogleLogin = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
        } catch (error) {
            console.error('Login error:', error);
        }
    };

    const handleLogout = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim() || !user) return;

        setSubmitting(true);
        try {
            await addDoc(collection(db, 'comments'), {
                text: newComment.trim(),
                authorId: user.uid,
                authorName: user.displayName,
                authorPhoto: user.photoURL,
                createdAt: serverTimestamp()
            });
            setNewComment('');
        } catch (error) {
            console.error('Error adding comment:', error);
        }
        setSubmitting(false);
    };

    const handleDelete = async (commentId) => {
        try {
            await deleteDoc(doc(db, 'comments', commentId));
        } catch (error) {
            console.error('Error deleting comment:', error);
        }
    };

    const formatTime = (timestamp) => {
        if (!timestamp) return '';
        const date = timestamp.toDate();
        return date.toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatDate = (timestamp) => {
        if (!timestamp) return '';
        const date = timestamp.toDate();
        return date.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short'
        });
    };

    return (
        <div className="px-3 md:px-8 py-6 md:py-16 max-w-3xl mx-auto w-full">
            <ScrollReveal className="flex flex-col gap-3 md:gap-4">
                {/* Header */}
                <div className="text-center mb-1 md:mb-2">
                    <h2 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white">
                        Guest <span className="text-primary">Book</span>
                    </h2>
                    <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-1 md:mt-2">
                        Leave a message or say hi! 👋
                    </p>
                </div>

                {/* Chat Container */}
                <div className="bg-white dark:bg-gray-800/50 rounded-2xl md:rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden backdrop-blur-sm">
                    {/* Chat Header */}
                    <div className="bg-gray-50 dark:bg-gray-800 px-3 py-2 md:px-4 md:py-3 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                        <div className="flex items-center gap-2 md:gap-3">
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                <span className="text-base md:text-xl">💬</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white text-xs md:text-sm">Guest Book Chat</h3>
                                <p className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400">
                                    {comments.length} messages
                                </p>
                            </div>
                        </div>
                        {user && (
                            <div className="flex items-center gap-1.5 md:gap-2">
                                <img src={user.photoURL} alt="" className="w-6 h-6 md:w-7 md:h-7 rounded-full" />
                                <button
                                    onClick={handleLogout}
                                    className="text-[10px] md:text-xs text-gray-500 hover:text-red-500 transition-colors"
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Messages Area */}
                    <div
                        ref={messagesContainerRef}
                        className="h-[280px] md:h-[400px] overflow-y-auto p-3 md:p-4 space-y-2 md:space-y-3 bg-gray-50/50 dark:bg-gray-900/30"
                    >
                        {loading ? (
                            <div className="flex items-center justify-center h-full">
                                <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
                            </div>
                        ) : comments.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-center">
                                <span className="text-5xl mb-3">👋</span>
                                <p className="text-gray-500 dark:text-gray-400 font-medium">
                                    No messages yet
                                </p>
                                <p className="text-gray-400 dark:text-gray-500 text-sm">
                                    Be the first to say hello!
                                </p>
                            </div>
                        ) : (
                            <>
                                {comments.map((comment, index) => {
                                    const isOwn = user && user.uid === comment.authorId;
                                    const showDate = index === 0 ||
                                        (comments[index - 1]?.createdAt?.toDate?.().toDateString() !==
                                            comment.createdAt?.toDate?.().toDateString());

                                    return (
                                        <div key={comment.id}>
                                            {/* Date separator */}
                                            {showDate && comment.createdAt && (
                                                <div className="flex justify-center my-3">
                                                    <span className="bg-white/80 dark:bg-gray-700/80 text-gray-500 dark:text-gray-400 text-xs px-3 py-1 rounded-full shadow-sm">
                                                        {formatDate(comment.createdAt)}
                                                    </span>
                                                </div>
                                            )}

                                            {/* Message bubble */}
                                            <div className={`flex items-start gap-1.5 md:gap-2 ${isOwn ? 'flex-row-reverse' : ''}`}>
                                                <img
                                                    src={comment.authorPhoto}
                                                    alt={comment.authorName}
                                                    className="w-7 h-7 md:w-9 md:h-9 rounded-full flex-shrink-0 shadow-md mt-0.5 md:mt-1"
                                                />
                                                <div
                                                    className={`group relative max-w-[75%] md:max-w-[70%] px-2.5 py-1.5 md:px-3 md:py-2 rounded-xl md:rounded-2xl shadow-md ${isOwn
                                                        ? 'bg-primary text-white rounded-tr-sm md:rounded-tr-md'
                                                        : 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-tl-sm md:rounded-tl-md'
                                                        }`}
                                                >
                                                    <p className={`text-xs md:text-sm font-bold ${isOwn ? 'text-white' : 'text-primary'}`}>
                                                        {comment.authorName}
                                                    </p>
                                                    <div className="flex items-end gap-1.5 md:gap-2">
                                                        <p className="text-xs md:text-sm break-words flex-1">{comment.text}</p>
                                                        <span className={`text-[8px] md:text-[10px] flex-shrink-0 ${isOwn ? 'text-white/60' : 'text-gray-400'}`}>
                                                            {formatTime(comment.createdAt)}
                                                        </span>
                                                    </div>

                                                    {/* Delete button */}
                                                    {isOwn && (
                                                        <button
                                                            onClick={() => handleDelete(comment.id)}
                                                            className="absolute -left-7 md:-left-8 top-1/2 -translate-y-1/2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity text-gray-400 hover:text-red-500 active:text-red-500"
                                                            title="Delete"
                                                        >
                                                            <span className="material-symbols-outlined text-base md:text-lg">delete</span>
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </>
                        )}
                    </div>

                    {/* Input Area */}
                    <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-2 md:p-3">
                        {user ? (
                            <form onSubmit={handleSubmit} className="flex items-center gap-1.5 md:gap-2">
                                <input
                                    type="text"
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    placeholder="Type a message..."
                                    className="flex-1 px-3 py-2 md:px-4 md:py-3 rounded-full bg-gray-100 dark:bg-gray-700 border-0 focus:ring-2 focus:ring-primary/50 outline-none text-gray-900 dark:text-white placeholder-gray-400 text-xs md:text-sm"
                                />
                                <button
                                    type="submit"
                                    disabled={!newComment.trim() || submitting}
                                    className="w-9 h-9 md:w-12 md:h-12 flex items-center justify-center bg-primary text-white rounded-full hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95 shadow-lg"
                                >
                                    <span className="material-symbols-outlined text-base md:text-xl">send</span>
                                </button>
                            </form>
                        ) : (
                            <button
                                onClick={handleGoogleLogin}
                                className="w-full flex items-center justify-center gap-2 md:gap-3 bg-gray-100 dark:bg-gray-700 px-4 py-2 md:px-6 md:py-3 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-all group"
                            >
                                <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                                <span className="font-semibold text-xs md:text-sm text-gray-700 dark:text-gray-200 group-hover:text-primary transition-colors">
                                    Sign in to chat
                                </span>
                            </button>
                        )}
                    </div>
                </div>
            </ScrollReveal>
        </div>
    );
};

export default Comments;
