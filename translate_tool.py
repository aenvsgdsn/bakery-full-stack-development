import tkinter as tk
from tkinter import ttk, messagebox, scrolledtext
import requests
import json
import pyttsx3
import pyperclip
from googletrans import Translator
import threading
import os

class TranslationTool:
    def __init__(self, root):
        self.root = root
        self.root.title("Language Translation Tool")
        self.root.geometry("800x600")
        self.root.configure(bg="#f5f5f5")
        
        # Initialize translator
        self.translator = Translator()
        
        # Initialize text-to-speech engine
        try:
            self.tts_engine = pyttsx3.init()
            self.tts_available = True
        except:
            self.tts_available = False
            print("Text-to-speech not available")
        
        # Language codes and names
        self.languages = {
            'English': 'en',
            'Spanish': 'es',
            'French': 'fr',
            'German': 'de',
            'Italian': 'it',
            'Portuguese': 'pt',
            'Russian': 'ru',
            'Japanese': 'ja',
            'Korean': 'ko',
            'Chinese (Simplified)': 'zh-cn',
            'Chinese (Traditional)': 'zh-tw',
            'Arabic': 'ar',
            'Hindi': 'hi',
            'Dutch': 'nl',
            'Swedish': 'sv',
            'Norwegian': 'no',
            'Danish': 'da',
            'Finnish': 'fi',
            'Polish': 'pl',
            'Turkish': 'tr',
            'Greek': 'el',
            'Hebrew': 'he',
            'Thai': 'th',
            'Vietnamese': 'vi',
            'Indonesian': 'id',
            'Malay': 'ms',
            'Filipino': 'tl',
            'Urdu': 'ur',
            'Persian': 'fa',
            'Bengali': 'bn'
        }
        
        self.setup_ui()
        
    def setup_ui(self):
        # Main title
        title_label = tk.Label(
            self.root,
            text="🌍 Language Translation Tool",
            font=("Arial", 20, "bold"),
            bg="#f5f5f5",
            fg="#2c3e50"
        )
        title_label.pack(pady=20)
        
        # Language selection frame
        lang_frame = tk.Frame(self.root, bg="#f5f5f5")
        lang_frame.pack(pady=10, padx=20, fill="x")
        
        # Source language
        tk.Label(lang_frame, text="Source Language:", font=("Arial", 12), bg="#f5f5f5").pack(side="left", padx=(0, 10))
        self.source_lang = ttk.Combobox(
            lang_frame,
            values=list(self.languages.keys()),
            state="readonly",
            width=20
        )
        self.source_lang.set("English")
        self.source_lang.pack(side="left", padx=(0, 20))
        
        # Swap button
        swap_btn = tk.Button(
            lang_frame,
            text="🔄",
            command=self.swap_languages,
            font=("Arial", 12),
            bg="#3498db",
            fg="white",
            relief="flat",
            padx=10
        )
        swap_btn.pack(side="left", padx=10)
        
        # Target language
        tk.Label(lang_frame, text="Target Language:", font=("Arial", 12), bg="#f5f5f5").pack(side="left", padx=(0, 10))
        self.target_lang = ttk.Combobox(
            lang_frame,
            values=list(self.languages.keys()),
            state="readonly",
            width=20
        )
        self.target_lang.set("Spanish")
        self.target_lang.pack(side="left")
        
        # Input text area
        input_frame = tk.Frame(self.root, bg="#f5f5f5")
        input_frame.pack(pady=10, padx=20, fill="both", expand=True)
        
        tk.Label(input_frame, text="Enter text to translate:", font=("Arial", 12, "bold"), bg="#f5f5f5").pack(anchor="w")
        
        self.input_text = scrolledtext.ScrolledText(
            input_frame,
            height=8,
            font=("Arial", 11),
            wrap="word",
            bg="white",
            relief="solid",
            borderwidth=1
        )
        self.input_text.pack(fill="both", expand=True, pady=(5, 0))
        
        # Control buttons frame
        control_frame = tk.Frame(self.root, bg="#f5f5f5")
        control_frame.pack(pady=10, padx=20)
        
        # Translate button
        self.translate_btn = tk.Button(
            control_frame,
            text="Translate",
            command=self.translate_text,
            font=("Arial", 12, "bold"),
            bg="#27ae60",
            fg="white",
            relief="flat",
            padx=30,
            pady=8
        )
        self.translate_btn.pack(side="left", padx=(0, 10))
        
        # Clear button
        clear_btn = tk.Button(
            control_frame,
            text="Clear",
            command=self.clear_text,
            font=("Arial", 12),
            bg="#e74c3c",
            fg="white",
            relief="flat",
            padx=20,
            pady=8
        )
        clear_btn.pack(side="left", padx=(0, 10))
        
        # Copy button
        self.copy_btn = tk.Button(
            control_frame,
            text="Copy",
            command=self.copy_translation,
            font=("Arial", 12),
            bg="#f39c12",
            fg="white",
            relief="flat",
            padx=20,
            pady=8,
            state="disabled"
        )
        self.copy_btn.pack(side="left", padx=(0, 10))
        
        # Text-to-speech button
        if self.tts_available:
            self.tts_btn = tk.Button(
                control_frame,
                text="🔊 Speak",
                command=self.speak_translation,
                font=("Arial", 12),
                bg="#9b59b6",
                fg="white",
                relief="flat",
                padx=20,
                pady=8,
                state="disabled"
            )
            self.tts_btn.pack(side="left")
        
        # Output text area
        output_frame = tk.Frame(self.root, bg="#f5f5f5")
        output_frame.pack(pady=10, padx=20, fill="both", expand=True)
        
        tk.Label(output_frame, text="Translation:", font=("Arial", 12, "bold"), bg="#f5f5f5").pack(anchor="w")
        
        self.output_text = scrolledtext.ScrolledText(
            output_frame,
            height=8,
            font=("Arial", 11),
            wrap="word",
            bg="white",
            relief="solid",
            borderwidth=1,
            state="disabled"
        )
        self.output_text.pack(fill="both", expand=True, pady=(5, 0))
        
        # Status bar
        self.status_var = tk.StringVar()
        self.status_var.set("Ready to translate")
        status_bar = tk.Label(
            self.root,
            textvariable=self.status_var,
            relief="sunken",
            anchor="w",
            bg="#ecf0f1",
            fg="#2c3e50"
        )
        status_bar.pack(side="bottom", fill="x")
        
        # Bind events
        self.input_text.bind("<KeyRelease>", self.on_text_change)
        
    def on_text_change(self, event=None):
        """Enable/disable translate button based on input"""
        if self.input_text.get("1.0", "end-1c").strip():
            self.translate_btn.config(state="normal")
        else:
            self.translate_btn.config(state="disabled")
    
    def swap_languages(self):
        """Swap source and target languages"""
        source = self.source_lang.get()
        target = self.target_lang.get()
        self.source_lang.set(target)
        self.target_lang.set(source)
        
        # Also swap the text content
        input_content = self.input_text.get("1.0", "end-1c")
        output_content = self.output_text.get("1.0", "end-1c")
        
        if output_content.strip():
            self.input_text.delete("1.0", "end")
            self.input_text.insert("1.0", output_content)
            self.output_text.config(state="normal")
            self.output_text.delete("1.0", "end")
            self.output_text.config(state="disabled")
    
    def translate_text(self):
        """Translate the input text"""
        text = self.input_text.get("1.0", "end-1c").strip()
        if not text:
            messagebox.showwarning("Warning", "Please enter text to translate")
            return
        
        source_code = self.languages.get(self.source_lang.get())
        target_code = self.languages.get(self.target_lang.get())
        
        if not source_code or not target_code:
            messagebox.showerror("Error", "Please select valid languages")
            return
        
        self.status_var.set("Translating...")
        self.translate_btn.config(state="disabled")
        
        # Run translation in a separate thread to avoid blocking UI
        threading.Thread(target=self._perform_translation, args=(text, source_code, target_code), daemon=True).start()
    
    def _perform_translation(self, text, source_code, target_code):
        """Perform the actual translation"""
        try:
            # Use Google Translate API
            result = self.translator.translate(text, src=source_code, dest=target_code)
            translated_text = result.text
            
            # Update UI in main thread
            self.root.after(0, self._update_output, translated_text)
            
        except Exception as e:
            error_msg = f"Translation failed: {str(e)}"
            self.root.after(0, lambda: messagebox.showerror("Error", error_msg))
            self.root.after(0, lambda: self.status_var.set("Translation failed"))
            self.root.after(0, lambda: self.translate_btn.config(state="normal"))
    
    def _update_output(self, translated_text):
        """Update the output text area with translation"""
        self.output_text.config(state="normal")
        self.output_text.delete("1.0", "end")
        self.output_text.insert("1.0", translated_text)
        self.output_text.config(state="disabled")
        
        # Enable copy and TTS buttons
        self.copy_btn.config(state="normal")
        if self.tts_available:
            self.tts_btn.config(state="normal")
        
        self.status_var.set("Translation completed")
        self.translate_btn.config(state="normal")
    
    def copy_translation(self):
        """Copy translated text to clipboard"""
        translated_text = self.output_text.get("1.0", "end-1c")
        if translated_text.strip():
            try:
                pyperclip.copy(translated_text)
                self.status_var.set("Translation copied to clipboard")
                messagebox.showinfo("Success", "Translation copied to clipboard!")
            except Exception as e:
                messagebox.showerror("Error", f"Failed to copy: {str(e)}")
    
    def speak_translation(self):
        """Speak the translated text"""
        if not self.tts_available:
            messagebox.showwarning("Warning", "Text-to-speech not available")
            return
        
        translated_text = self.output_text.get("1.0", "end-1c")
        if translated_text.strip():
            try:
                # Set voice properties
                voices = self.tts_engine.getProperty('voices')
                if voices:
                    # Try to set a voice that matches the target language
                    target_code = self.languages.get(self.target_lang.get(), 'en')
                    for voice in voices:
                        if target_code in voice.id.lower():
                            self.tts_engine.setProperty('voice', voice.id)
                            break
                
                self.tts_engine.setProperty('rate', 150)
                self.tts_engine.setProperty('volume', 0.8)
                
                # Speak in a separate thread
                threading.Thread(target=self.tts_engine.say, args=(translated_text,), daemon=True).start()
                threading.Thread(target=self.tts_engine.runAndWait, daemon=True).start()
                
                self.status_var.set("Speaking translation...")
                
            except Exception as e:
                messagebox.showerror("Error", f"Text-to-speech failed: {str(e)}")
    
    def clear_text(self):
        """Clear both input and output text areas"""
        self.input_text.delete("1.0", "end")
        self.output_text.config(state="normal")
        self.output_text.delete("1.0", "end")
        self.output_text.config(state="disabled")
        
        # Disable buttons
        self.translate_btn.config(state="disabled")
        self.copy_btn.config(state="disabled")
        if self.tts_available:
            self.tts_btn.config(state="disabled")
        
        self.status_var.set("Ready to translate")

def main():
    root = tk.Tk()
    app = TranslationTool(root)
    
    # Center the window
    root.update_idletasks()
    width = root.winfo_width()
    height = root.winfo_height()
    x = (root.winfo_screenwidth() // 2) - (width // 2)
    y = (root.winfo_screenheight() // 2) - (height // 2)
    root.geometry(f"{width}x{height}+{x}+{y}")
    
    root.mainloop()

if __name__ == "__main__":
    main() 