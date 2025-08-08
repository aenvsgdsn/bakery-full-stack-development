# 🌍 Language Translation Tool

A modern Python GUI application for translating text between multiple languages using Google Translate API. Features a clean, user-friendly interface with text-to-speech and clipboard integration.

## ✨ Features

### Core Translation
- **Multi-language Support**: Translate between 30+ languages
- **Real-time Translation**: Fast and accurate translations using Google Translate
- **Language Detection**: Automatic source language detection
- **Large Text Support**: Handle long paragraphs and documents

### User Interface
- **Modern GUI**: Clean, intuitive interface built with tkinter
- **Language Selection**: Dropdown menus for easy language selection
- **Swap Languages**: Quick button to swap source and target languages
- **Status Bar**: Real-time status updates during translation

### Additional Features
- **Text-to-Speech**: 🔊 Listen to translated text (optional)
- **Copy to Clipboard**: 📋 One-click copy of translated text
- **Clear Function**: 🗑️ Clear both input and output areas
- **Responsive Design**: Adapts to different window sizes

## 🚀 Quick Start

### Prerequisites
- Python 3.7 or higher
- Internet connection (for translation API)

### Installation

1. **Clone or download the project**
   ```bash
   # If you have the files locally, navigate to the project directory
   cd "path/to/your/project"
   ```

2. **Install required packages**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   python translate_tool.py
   ```

## 📦 Dependencies

The following packages are automatically installed:

- **googletrans==4.0.0rc1**: Google Translate API wrapper
- **pyttsx3==2.90**: Text-to-speech functionality
- **pyperclip==1.8.2**: Clipboard operations
- **requests==2.31.0**: HTTP requests for API calls

## 🎯 How to Use

### Basic Translation
1. **Select Source Language**: Choose the language of your input text
2. **Select Target Language**: Choose the language you want to translate to
3. **Enter Text**: Type or paste text in the input area
4. **Translate**: Click the "Translate" button
5. **View Result**: See the translation in the output area

### Advanced Features

#### Language Swapping
- Click the 🔄 button to quickly swap source and target languages
- The text content will also be swapped automatically

#### Text-to-Speech
- After translation, click the 🔊 "Speak" button
- The translated text will be read aloud
- Voice selection attempts to match the target language

#### Copy Translation
- Click the "Copy" button to copy translated text to clipboard
- Use Ctrl+V to paste anywhere

#### Clear All
- Click "Clear" to reset both input and output areas

## 🌐 Supported Languages

The tool supports 30+ languages including:

| Language | Code | Language | Code |
|----------|------|----------|------|
| English | en | Spanish | es |
| French | fr | German | de |
| Italian | it | Portuguese | pt |
| Russian | ru | Japanese | ja |
| Korean | ko | Chinese (Simplified) | zh-cn |
| Chinese (Traditional) | zh-tw | Arabic | ar |
| Hindi | hi | Dutch | nl |
| Swedish | sv | Norwegian | no |
| Danish | da | Finnish | fi |
| Polish | pl | Turkish | tr |
| Greek | el | Hebrew | he |
| Thai | th | Vietnamese | vi |
| Indonesian | id | Malay | ms |
| Filipino | tl | Urdu | ur |
| Persian | fa | Bengali | bn |

## 🔧 Technical Details

### Architecture
- **GUI Framework**: tkinter (Python's standard GUI library)
- **Translation API**: Google Translate (via googletrans library)
- **Text-to-Speech**: pyttsx3 (cross-platform TTS)
- **Threading**: Non-blocking UI with background translation

### Key Components
- **TranslationTool Class**: Main application class
- **Language Mapping**: Dictionary of language names to ISO codes
- **Threading**: Separate threads for translation and TTS
- **Error Handling**: Comprehensive error handling and user feedback

## 🛠️ Troubleshooting

### Common Issues

#### Translation Fails
- **Check Internet Connection**: Ensure you have a stable internet connection
- **API Limits**: Google Translate may have rate limits
- **Text Length**: Very long texts might timeout

#### Text-to-Speech Not Working
- **System Voices**: Ensure your system has TTS voices installed
- **Language Support**: Some languages may not have TTS voices
- **Windows**: May need to install additional language packs

#### Copy Function Not Working
- **Clipboard Access**: Some systems may block clipboard access
- **Dependencies**: Ensure pyperclip is properly installed

### Error Messages

| Error | Solution |
|-------|----------|
| "Translation failed" | Check internet connection and try again |
| "Text-to-speech not available" | Install system TTS voices |
| "Failed to copy" | Check clipboard permissions |

## 🎨 Customization

### Changing Colors
Edit the color codes in the `setup_ui()` method:
```python
bg="#f5f5f5"  # Background color
fg="#2c3e50"  # Text color
```

### Adding Languages
Add new languages to the `languages` dictionary:
```python
'New Language': 'language_code'
```

### Modifying UI Layout
The interface is built with frames and can be easily modified by adjusting the `setup_ui()` method.

## 📱 System Requirements

### Minimum Requirements
- **OS**: Windows 10/11, macOS 10.14+, or Linux
- **Python**: 3.7 or higher
- **RAM**: 512 MB
- **Storage**: 50 MB free space
- **Internet**: Required for translation

### Recommended
- **OS**: Latest version of your operating system
- **Python**: 3.9 or higher
- **RAM**: 2 GB or more
- **Storage**: 100 MB free space
- **Internet**: High-speed connection

## 🔒 Privacy & Security

- **No Data Storage**: Translations are not stored locally or on servers
- **API Usage**: Uses Google Translate API (subject to Google's privacy policy)
- **Offline TTS**: Text-to-speech works offline using system voices
- **No Registration**: No account creation or personal data required

## 🚀 Future Enhancements

Potential features for future versions:
- **Offline Translation**: Download language models for offline use
- **File Translation**: Support for translating text files
- **Translation History**: Save recent translations
- **Custom API Keys**: Support for paid translation services
- **Voice Input**: Speech-to-text for input
- **Batch Translation**: Translate multiple texts at once

## 📄 License

This project is created for educational purposes. The translation functionality relies on Google Translate API.

## 🤝 Contributing

Feel free to contribute by:
- Reporting bugs
- Suggesting new features
- Improving the UI/UX
- Adding support for more languages

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Ensure all dependencies are installed correctly
3. Verify your internet connection
4. Try restarting the application

---

**Enjoy translating with ease! 🌍✨** 