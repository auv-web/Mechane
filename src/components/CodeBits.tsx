import React, { useState, useEffect } from 'react';
import { getThemeColors, fonts } from '../lib/designTokens';
import { MessageSquare, Heart, Share2, Code2, Play, Plus, X, User, Check, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '../lib/supabase';

interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
}

interface CodeSnippet {
  id: string;
  title: string;
  language: string;
  code: string;
  author: string;
  likes: number;
  comments: Comment[];
  date: string;
  hasLiked?: boolean;
}

const INITIAL_SNIPPETS: CodeSnippet[] = [
  {
    id: "1",
    title: "Fibonacci Generator",
    language: "python",
    code: "def fibonacci(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b\n\nprint(list(fibonacci(10)))",
    author: "CodeNinja",
    likes: 42,
    date: "2 hours ago",
    comments: [
      { id: "c1", author: "PythonFan", text: "Nice use of generators!", date: "1 hour ago" }
    ]
  },
  {
    id: "2",
    title: "Simple HTTP Server",
    language: "javascript",
    code: "const http = require('http');\n\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'text/plain' });\n  res.end('Hello World\\n');\n});\n\nserver.listen(3000, () => {\n  console.log('Server running');\n});",
    author: "NodeMaster",
    likes: 28,
    date: "5 hours ago",
    comments: []
  },
  {
    id: "3",
    title: "CSS Glassmorphism",
    language: "css",
    code: ".glass {\n  background: rgba(255, 255, 255, 0.1);\n  backdrop-filter: blur(10px);\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  border-radius: 12px;\n}",
    author: "UI_Wizard",
    likes: 156,
    date: "1 day ago",
    comments: [
      { id: "c2", author: "DesignGuru", text: "This looks amazing on dark backgrounds.", date: "12 hours ago" },
      { id: "c3", author: "DevNewb", text: "Is backdrop-filter widely supported?", date: "2 hours ago" }
    ]
  }
];

export function CodeBits({ activeTheme, session, onUpload }: any) {
  const theme = getThemeColors(activeTheme);
  const [snippets, setSnippets] = useState<CodeSnippet[]>([]);
  const [isComposing, setIsComposing] = useState(false);
  const [activeTab, setActiveTab] = useState<'trending' | 'newest' | 'my-codes'>('trending');
  
  // Compose state
  const [composeTitle, setComposeTitle] = useState("");
  const [composeLang, setComposeLang] = useState("javascript");
  const [composeCode, setComposeCode] = useState("");
  
  // Comment state
  const [activeCommentPost, setActiveCommentPost] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    const fetchSnippets = async () => {
      try {
        const { data: snippetsData, error: snippetsError } = await supabase
          .from('code_bits')
          .select('*')
          .order('created_at', { ascending: false });

        if (snippetsData && !snippetsError) {
          const formatted = snippetsData.map(s => ({
            id: s.id,
            title: s.title,
            language: s.language,
            code: s.code,
            author: s.author_name,
            likes: 0,
            comments: [],
            date: new Date(s.created_at).toLocaleDateString()
          }));
          setSnippets(formatted.length > 0 ? formatted : INITIAL_SNIPPETS);
        } else {
          setSnippets(INITIAL_SNIPPETS);
        }
      } catch (e) {
        setSnippets(INITIAL_SNIPPETS);
      }
    };
    fetchSnippets();
  }, []);

  useEffect(() => {
    const fetchLikes = async () => {
      try {
        const { data, error } = await supabase
          .from('code_bit_likes')
          .select('code_bit_id, user_id');
        
        if (data && !error) {
          const likeCounts: Record<string, number> = {};
          const myLikes = new Set<string>();
          
          data.forEach((like: any) => {
            likeCounts[like.code_bit_id] = (likeCounts[like.code_bit_id] || 0) + 1;
            if (session?.user && like.user_id === session.user.id) {
              myLikes.add(like.code_bit_id);
            }
          });

          setSnippets(prev => prev.map(s => ({
            ...s,
            likes: likeCounts[s.id] || s.likes,
            hasLiked: myLikes.has(s.id) || !!s.hasLiked
          })));
        }
      } catch (e) {
        console.error("Error fetching likes from Supabase:", e);
      }
    };

    fetchLikes();
  }, [session]);

  const saveSnippets = (newSnippets: CodeSnippet[]) => {
    setSnippets(newSnippets);
  };

  const handlePublish = async () => {
    if (!composeTitle || !composeCode || !session?.user) {
      if (!session?.user) alert("Please log in to publish a code bit.");
      return;
    }
    const userName = session.user.email?.split('@')[0] || "Guest";
    
    // Optimistic UI update
    const tempId = Date.now().toString();
    const newSnippet: CodeSnippet = {
      id: tempId,
      title: composeTitle,
      language: composeLang,
      code: composeCode,
      author: userName,
      likes: 0,
      comments: [],
      date: "Just now"
    };
    setSnippets([newSnippet, ...snippets]);
    setIsComposing(false);
    setComposeTitle("");
    setComposeCode("");

    try {
      const { data, error } = await supabase
        .from('code_bits')
        .insert({
          title: newSnippet.title,
          language: newSnippet.language,
          code: newSnippet.code,
          author_id: session.user.id,
          author_name: userName
        })
        .select()
        .single();
        
      if (data && !error) {
        // Update the optimistic snippet with real ID
        setSnippets(prev => prev.map(s => s.id === tempId ? { ...s, id: data.id } : s));
      } else {
        throw error;
      }
    } catch (e) {
      console.error("Failed to publish snippet:", e);
      // Revert optimistic update
      setSnippets(prev => prev.filter(s => s.id !== tempId));
    }
  };

  const toggleLike = async (id: string) => {
    if (!session?.user) {
      alert("Please log in to like code bits.");
      return;
    }

    const snippet = snippets.find(s => s.id === id);
    if (!snippet) return;

    const isLiked = !!snippet.hasLiked;
    
    // Optimistic UI update
    setSnippets(snippets.map(s => {
      if (s.id === id) {
        return { ...s, likes: s.likes + (isLiked ? -1 : 1), hasLiked: !isLiked };
      }
      return s;
    }));

    try {
      if (isLiked) {
        // Remove like
        const { error } = await supabase
          .from('code_bit_likes')
          .delete()
          .eq('code_bit_id', id)
          .eq('user_id', session.user.id);
          
        if (error) throw error;
      } else {
        // Add like
        const { error } = await supabase
          .from('code_bit_likes')
          .insert({ code_bit_id: id, user_id: session.user.id });
          
        if (error) throw error;
      }
    } catch (e) {
      console.error("Error toggling like in Supabase:", e);
      // Revert optimistic update on failure
      setSnippets(snippets.map(s => {
        if (s.id === id) {
          return { ...s, likes: s.likes + (isLiked ? 1 : -1), hasLiked: isLiked };
        }
        return s;
      }));
    }
  };

  const addComment = (id: string) => {
    if (!commentText.trim()) return;
    const userName = session?.user?.email?.split('@')[0] || "Guest";
    saveSnippets(snippets.map(s => {
      if (s.id === id) {
        return {
          ...s,
          comments: [...s.comments, {
            id: Date.now().toString(),
            author: userName,
            text: commentText,
            date: "Just now"
          }]
        };
      }
      return s;
    }));
    setCommentText("");
  };

  let displayedSnippets = [...snippets];
  if (activeTab === 'trending') {
    displayedSnippets.sort((a, b) => b.likes - a.likes);
  } else if (activeTab === 'newest') {
    // Already sorted assuming newest first in array, but just in case
    displayedSnippets.sort((a, b) => parseInt(b.id) - parseInt(a.id));
  } else if (activeTab === 'my-codes') {
    const userName = session?.user?.email?.split('@')[0] || "Guest";
    displayedSnippets = displayedSnippets.filter(s => s.author === userName);
  }

  return (
    <div className="flex-1 flex flex-col relative w-full h-full overflow-hidden" style={{ color: theme.ink }}>
      <div className="px-6 md:px-12 pt-8 pb-4 border-b shrink-0 flex flex-col md:flex-row md:items-center justify-between gap-4" style={{ borderColor: theme.border }}>
        <div>
          <h2 className="text-3xl font-light tracking-tight flex items-center gap-3">
            <Code2 className="w-8 h-8" style={{ color: theme.brand }} />
            Community Codes
          </h2>
          <p className="mt-2" style={{ color: theme.inkMuted }}>
            Discover, share, and discuss code snippets with the Mechane community.
          </p>
        </div>
        <button
          onClick={() => setIsComposing(true)}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-white font-bold text-sm shadow-lg transition-transform hover:scale-105 active:scale-95"
          style={{ backgroundColor: theme.brand }}
        >
          <Plus className="w-4 h-4" />
          New Code Bit
        </button>
      </div>

      <div className="flex px-6 md:px-12 py-3 gap-6 shrink-0 border-b overflow-x-auto hide-scrollbar" style={{ borderColor: theme.border }}>
        {(['trending', 'newest', 'my-codes'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-sm font-bold uppercase tracking-wider whitespace-nowrap pb-1 transition-colors ${activeTab === tab ? "border-b-2" : "border-transparent opacity-60 hover:opacity-100"}`}
            style={{ 
              borderColor: activeTab === tab ? theme.brand : 'transparent',
              color: activeTab === tab ? theme.brand : theme.inkMuted
            }}
          >
            {tab.replace('-', ' ')}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-6 md:p-12 pb-32 space-y-6">
        {displayedSnippets.length === 0 ? (
          <div className="text-center py-20" style={{ color: theme.inkMuted }}>
            <Code2 className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p>No code bits found in this section.</p>
          </div>
        ) : (
          displayedSnippets.map(snippet => (
            <div key={snippet.id} className="rounded-2xl border overflow-hidden shadow-sm transition-all" style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
              <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: theme.border }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-sm" style={{ backgroundColor: theme.brandDark }}>
                    {snippet.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-base">{snippet.title}</h3>
                    <div className="flex items-center gap-2 text-xs" style={{ color: theme.inkMuted }}>
                      <span className="font-medium text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded uppercase tracking-wider">{snippet.language}</span>
                      <span>•</span>
                      <span>{snippet.author}</span>
                      <span>•</span>
                      <span>{snippet.date}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4 overflow-x-auto text-sm" style={{ backgroundColor: theme.isLight ? '#F8FAFC' : '#000', fontFamily: fonts.mono }}>
                <pre className="m-0"><code style={{ color: theme.isLight ? '#334155' : '#E2E8F0' }}>{snippet.code}</code></pre>
              </div>
              <div className="p-3 border-t flex flex-col gap-4" style={{ borderColor: theme.border, backgroundColor: theme.surfaceMuted }}>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => toggleLike(snippet.id)}
                    className="flex items-center gap-1.5 text-sm font-bold transition-colors"
                    style={{ color: snippet.hasLiked ? theme.error : theme.inkMuted }}
                  >
                    <Heart className={`w-5 h-5 ${snippet.hasLiked ? "fill-current" : ""}`} />
                    {snippet.likes}
                  </button>
                  <button 
                    onClick={() => setActiveCommentPost(activeCommentPost === snippet.id ? null : snippet.id)}
                    className="flex items-center gap-1.5 text-sm font-bold transition-colors"
                    style={{ color: activeCommentPost === snippet.id ? theme.brand : theme.inkMuted }}
                  >
                    <MessageSquare className="w-5 h-5" />
                    {snippet.comments.length}
                  </button>
                  <button className="flex items-center gap-1.5 text-sm font-bold transition-colors" style={{ color: theme.inkMuted }}>
                    <Share2 className="w-5 h-5" />
                    Share
                  </button>
                </div>

                <AnimatePresence>
                  {activeCommentPost === snippet.id && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-col gap-3 overflow-hidden"
                    >
                      <div className="flex gap-2 mt-2">
                        <input
                          type="text"
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          onKeyDown={(e) => { if(e.key === 'Enter') addComment(snippet.id) }}
                          placeholder="Add a comment..."
                          className="flex-1 px-4 py-2 rounded-xl border text-sm outline-none focus:ring-2"
                          style={{ 
                            backgroundColor: theme.surface, 
                            borderColor: theme.border, 
                            color: theme.ink,
                            '--tw-ring-color': theme.brand 
                          } as any}
                        />
                        <button 
                          onClick={() => addComment(snippet.id)}
                          className="px-4 py-2 rounded-xl text-white font-bold text-sm"
                          style={{ backgroundColor: theme.brand }}
                        >
                          Post
                        </button>
                      </div>
                      
                      {snippet.comments.length > 0 && (
                        <div className="flex flex-col gap-3 mt-2 pl-2 border-l-2" style={{ borderColor: theme.borderStrong }}>
                          {snippet.comments.map(comment => (
                            <div key={comment.id} className="flex flex-col">
                              <div className="flex items-center gap-2 text-xs mb-1">
                                <span className="font-bold" style={{ color: theme.ink }}>{comment.author}</span>
                                <span style={{ color: theme.inkFaint }}>{comment.date}</span>
                              </div>
                              <p className="text-sm" style={{ color: theme.inkMuted }}>{comment.text}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))
        )}
      </div>

      <AnimatePresence>
        {isComposing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: 50, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 20, scale: 0.95 }}
              className="w-full max-w-2xl rounded-3xl border shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
              style={{ backgroundColor: theme.page, borderColor: theme.border }}
            >
              <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
                <h3 className="font-bold text-lg" style={{ color: theme.ink }}>Create Code Bit</h3>
                <button onClick={() => setIsComposing(false)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                  <X className="w-5 h-5" style={{ color: theme.inkMuted }} />
                </button>
              </div>
              <div className="p-6 flex-1 overflow-y-auto flex flex-col gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: theme.inkFaint }}>Title</label>
                  <input
                    type="text"
                    value={composeTitle}
                    onChange={e => setComposeTitle(e.target.value)}
                    placeholder="E.g., Python Bubble Sort"
                    className="w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 font-medium"
                    style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.ink, '--tw-ring-color': theme.brand } as any}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: theme.inkFaint }}>Language</label>
                  <select
                    value={composeLang}
                    onChange={e => setComposeLang(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 font-medium appearance-none cursor-pointer"
                    style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.ink, '--tw-ring-color': theme.brand } as any}
                  >
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                    <option value="css">CSS</option>
                    <option value="html">HTML</option>
                    <option value="java">Java</option>
                    <option value="cpp">C++</option>
                  </select>
                </div>
                <div className="flex-1 flex flex-col">
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: theme.inkFaint }}>Code</label>
                  <textarea
                    value={composeCode}
                    onChange={e => setComposeCode(e.target.value)}
                    placeholder="Write your code here..."
                    className="w-full flex-1 min-h-[200px] p-4 rounded-xl border outline-none focus:ring-2 resize-none"
                    style={{ 
                      backgroundColor: theme.isLight ? '#F8FAFC' : '#0A0A0A', 
                      borderColor: theme.border, 
                      color: theme.isLight ? '#334155' : '#E2E8F0',
                      fontFamily: fonts.mono,
                      '--tw-ring-color': theme.brand 
                    } as any}
                    spellCheck="false"
                  />
                </div>
              </div>
              <div className="p-4 border-t flex justify-end gap-3" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
                <button
                  onClick={() => setIsComposing(false)}
                  className="px-6 py-2.5 rounded-full font-bold text-sm transition-colors"
                  style={{ color: theme.inkMuted }}
                >
                  Cancel
                </button>
                <button
                  onClick={handlePublish}
                  disabled={!composeTitle || !composeCode}
                  className="px-8 py-2.5 rounded-full font-bold text-sm text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  style={{ backgroundColor: theme.brand }}
                >
                  <Check className="w-4 h-4" />
                  Publish
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
