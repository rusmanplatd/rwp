import React from "react";

const AnimatedText: React.FC<{ text: string; className?: string; startIndex?: number }> = ({
  text,
  className = "",
  startIndex = 0,
}) => (
  <>
    {Array.from(text).map((char, i) => (
      <span
        key={i}
        className={`inline-block animate-slideUpFadeIn ${className}`}
        style={{ animationDelay: `${(startIndex + i) * 0.05}s` }}
        aria-hidden="true"
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ))}
  </>
);

const Hero: React.FC = () => {
  const prefix = "Hi, I'm ";
  const name = "Your Name";
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-blue-900 to-blue-600 text-white text-center px-4">
      <h1 className="text-5xl md:text-7xl font-extrabold mb-4 drop-shadow-lg">
        <AnimatedText text={prefix} />
        <span className="text-teal-300">
          <AnimatedText text={name} startIndex={prefix.length} />
        </span>
      </h1>
      <h2 className="text-2xl md:text-3xl font-medium mb-6">
        Full Stack Software Engineer
      </h2>
      <p className="max-w-xl text-lg md:text-xl mb-8 opacity-90">
        I build scalable web applications and deliver robust solutions using modern technologies across the stack.
      </p>
      <a
        href="#contact"
        className="inline-block bg-teal-400 hover:bg-teal-300 text-blue-900 font-bold py-3 px-8 rounded-full shadow-lg transition"
      >
        Contact Me
      </a>
      <div className="flex justify-center gap-5 mt-10">
        <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <svg className="w-7 h-7 fill-white hover:fill-teal-300 transition" viewBox="0 0 24 24"><path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.1 3.29 9.43 7.86 10.96.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.3 1.19-3.11-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.19a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.5 3.17-1.19 3.17-1.19.63 1.59.23 2.76.11 3.05.74.81 1.19 1.85 1.19 3.11 0 4.43-2.69 5.41-5.25 5.7.42.36.79 1.09.79 2.2 0 1.59-.01 2.87-.01 3.26 0 .31.21.68.8.56C20.71 21.45 24 17.12 24 12.02 24 5.74 18.27.5 12 .5z"/></svg>
        </a>
        <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <svg className="w-7 h-7 fill-white hover:fill-teal-300 transition" viewBox="0 0 24 24"><path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 10.28h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.88v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z"/></svg>
        </a>
        <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
          <svg className="w-7 h-7 fill-white hover:fill-teal-300 transition" viewBox="0 0 24 24"><path d="M24 4.56c-.88.39-1.83.65-2.82.77a4.93 4.93 0 0 0 2.16-2.72c-.95.56-2 .97-3.13 1.19a4.92 4.92 0 0 0-8.39 4.48A13.97 13.97 0 0 1 1.67 3.15a4.92 4.92 0 0 0 1.52 6.57c-.8-.02-1.56-.25-2.22-.62v.06a4.93 4.93 0 0 0 3.95 4.83c-.39.11-.8.17-1.22.17-.3 0-.58-.03-.86-.08a4.93 4.93 0 0 0 4.6 3.42A9.87 9.87 0 0 1 0 21.54a13.94 13.94 0 0 0 7.56 2.22c9.05 0 14-7.5 14-14v-.64A9.94 9.94 0 0 0 24 4.56z"/></svg>
        </a>
        <a href="https://instagram.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <svg className="w-7 h-7 fill-white hover:fill-teal-300 transition" viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.584.012 4.85.07 1.17.056 1.97.24 2.43.41.59.22 1.01.48 1.45.92.44.44.7.86.92 1.45.17.46.354 1.26.41 2.43.058 1.266.07 1.65.07 4.85s-.012 3.584-.07 4.85c-.056 1.17-.24 1.97-.41 2.43-.22.59-.48 1.01-.92 1.45-.44.44-.86.7-1.45.92-.46.17-1.26.354-2.43.41-1.266.058-1.65.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.97-.24-2.43-.41-.59-.22-1.01-.48-1.45-.92-.44-.44-.7-.86-.92-1.45-.17-.46-.354-1.26-.41-2.43C2.212 15.784 2.2 15.4 2.2 12s.012-3.584.07-4.85c.056-1.17.24-1.97.41-2.43.22-.59.48-1.01.92-1.45.44-.44.86-.7 1.45-.92.46-.17 1.26-.354 2.43-.41C8.416 2.212 8.8 2.2 12 2.2zm0-2.2C8.736 0 8.332.012 7.052.07c-1.28.058-2.16.24-2.91.51-.8.29-1.48.68-2.16 1.36-.68.68-1.07 1.36-1.36 2.16-.27.75-.452 1.63-.51 2.91C.012 8.332 0 8.736 0 12c0 3.264.012 3.668.07 4.948.058 1.28.24 2.16.51 2.91.29.8.68 1.48 1.36 2.16.68.68 1.36 1.07 2.16 1.36.75.27 1.63.452 2.91.51C8.332 23.988 8.736 24 12 24c3.264 0 3.668-.012 4.948-.07 1.28-.058 2.16-.24 2.91-.51.8-.29 1.48-.68 2.16-1.36.68-.68 1.07-1.36 1.36-2.16.27-.75.452-1.63.51-2.91.058-1.28.07-1.684.07-4.948 0-3.264-.012-3.668-.07-4.948-.058-1.28-.24-2.16-.51-2.91-.29-.8-.68-1.48-1.36-2.16-.68-.68-1.36-1.07-2.16-1.36-.75-.27-1.63-.452-2.91-.51C15.668.012 15.264 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm7.844-10.406a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg>
        </a>
        <a href="mailto:your.email@example.com" target="_blank" rel="noopener noreferrer" aria-label="Email">
          <svg className="w-7 h-7 fill-white hover:fill-teal-300 transition" viewBox="0 0 24 24"><path d="M12 13.065L.8 6.2V18a2 2 0 0 0 2 2h18.4a2 2 0 0 0 2-2V6.2l-11.2 6.865zm10.4-9.065H1.6a2 2 0 0 0-1.6 2l11.2 6.865L22.4 6a2 2 0 0 0-1.6-2z"/></svg>
        </a>
        <a href="https://youtube.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
          <svg className="w-7 h-7 fill-white hover:fill-teal-300 transition" viewBox="0 0 24 24"><path d="M23.498 6.186a2.994 2.994 0 0 0-2.11-2.116C19.24 3.5 12 3.5 12 3.5s-7.24 0-9.388.57A2.994 2.994 0 0 0 .502 6.186C0 8.34 0 12 0 12s0 3.66.502 5.814a2.994 2.994 0 0 0 2.11 2.116C4.76 20.5 12 20.5 12 20.5s7.24 0 9.388-.57a2.994 2.994 0 0 0 2.11-2.116C24 15.66 24 12 24 12s0-3.66-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
        </a>
        {/* GitLab */}
        <a href="https://gitlab.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="GitLab">
          <svg className="w-7 h-7 fill-white hover:fill-teal-300 transition" viewBox="0 0 24 24">
            <path d="M22.545 13.408l-2.19-6.736c-.18-.553-.95-.553-1.13 0l-1.47 4.522H6.245l-1.47-4.522c-.18-.553-.95-.553-1.13 0l-2.19 6.736c-.13.4.01.84.36 1.08l9.185 6.67c.34.25.8.25 1.14 0l9.185-6.67c.35-.24.49-.68.36-1.08z"/>
          </svg>
        </a>
        {/* Telegram */}
        <a href="https://t.me/yourusername" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
          <svg className="w-7 h-7 fill-white hover:fill-teal-300 transition" viewBox="0 0 24 24">
            <path d="M9.993 15.674l-.426 4.01c.61 0 .87-.263 1.19-.577l2.86-2.715 5.934 4.33c1.087.6 1.86.285 2.14-.99l3.88-18.13c.35-1.62-.59-2.25-1.65-1.87L1.13 9.13c-1.6.62-1.58 1.51-.28 1.91l4.92 1.54 11.42-7.2c.54-.34 1.03-.15.63.22l-9.24 8.37z"/>
          </svg>
        </a>
        {/* WhatsApp */}
        <a href="https://wa.me/yourphonenumber" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <svg className="w-7 h-7 fill-white hover:fill-teal-300 transition" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.67.15-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.007-.372-.009-.571-.009-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.099 3.2 5.077 4.366.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.288.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;
