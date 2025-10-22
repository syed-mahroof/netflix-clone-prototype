# 🎬 Netflix Web App Prototype

A fully functional Netflix-like web application with hover video previews, full-screen playback, and responsive design.

![Netflix Clone](https://img.shields.io/badge/Netflix-Clone-E50914?style=for-the-badge&logo=netflix)
![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react)
![Django](https://img.shields.io/badge/Django-4.2-092E20?style=for-the-badge&logo=django)
![Tailwind](https://img.shields.io/badge/Tailwind-3.x-38B2AC?style=for-the-badge&logo=tailwind-css)

---

## ✨ Features

### Core Features
- ✅ **Hover Video Preview** - Video plays after 1 second hover
- ✅ **Click-to-Play** - Full-screen video player
- ✅ **Smooth Navigation** - Tab-based filtering with shuffled content
- ✅ **Hero Banner** - Featured movie showcase
- ✅ **Responsive Design** - Works on mobile, tablet, and desktop

### Bonus Features
- 🎨 **Smooth Animations** - Fade, scale, and slide effects
- ⌨️ **Keyboard Shortcuts** - ESC, SPACE, M for controls
- 📱 **Mobile Menu** - Slide-out navigation drawer
- 🔍 **Search & Notifications** - UI elements (functional in future)
- 👤 **Profile Dropdown** - Account management UI
- ⚡ **Performance Optimized** - Lazy loading, video preloading

---

## 🛠️ Technology Stack

### Frontend
- **React.js 18.x** - Component-based UI
- **Redux Toolkit** - State management
- **Tailwind CSS** - Utility-first styling
- **React Player** - Video playback (with native fallback)
- **React Icons** - Icon library
- **Axios** - HTTP client

### Backend
- **Django 4.2** - Python web framework
- **Django REST Framework** - RESTful API
- **SQLite3** - Database
- **CORS Headers** - Cross-origin requests
- **Python Decouple** - Environment variables

### External APIs
- **TMDB API** - Movie data and posters

---

## 📁 Project Structure

```
netflix-prototype/
├── backend/
│   └── netflix_backend/
│       ├── netflix_backend/
│       │   ├── settings.py
│       │   ├── urls.py
│       │   └── wsgi.py
│       ├── movies/
│       │   ├── models.py
│       │   ├── views.py
│       │   ├── serializers.py
│       │   ├── admin.py
│       │   └── urls.py
│       ├── .env
│       ├── db.sqlite3
│       ├── manage.py
│       └── requirements.txt
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── HeroBanner.jsx
    │   │   ├── MovieGrid.jsx
    │   │   ├── MovieCard.jsx
    │   │   ├── VideoPlayer.jsx
    │   │   ├── LoadingSpinner.jsx
    │   │   └── ErrorMessage.jsx
    │   ├── store/
    │   │   ├── store.js
    │   │   └── moviesSlice.js
    │   ├── services/
    │   │   └── api.js
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    ├── tailwind.config.js
    ├── postcss.config.js
    └── package.json
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v16 or higher)
- **Python** (v3.8 or higher)
- **TMDB API Key** (free from themoviedb.org)

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend/netflix_backend
```

2. **Create virtual environment:**
```bash
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (Mac/Linux)
source venv/bin/activate
```

3. **Install dependencies:**
```bash
pip install -r requirements.txt
```

4. **Create .env file:**
```bash
# Create .env in backend/netflix_backend/
echo "TMDB_API_KEY=your_api_key_here" > .env
```

5. **Run migrations:**
```bash
python manage.py makemigrations
python manage.py migrate
```

6. **Create superuser (optional):**
```bash
python manage.py createsuperuser
```

7. **Start backend server:**
```bash
python manage.py runserver
```
Backend runs on `http://127.0.0.1:8000/`

---

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm start
```
Frontend runs on `http://localhost:3000/`

---

## 📊 API Endpoints

### Movies API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/movies/` | Get all movies |
| POST | `/api/movies/fetch_from_tmdb/` | Fetch movies from TMDB |
| POST | `/api/movies/{id}/play/` | Mark movie as playing |
| POST | `/api/movies/{id}/stop/` | Mark movie as stopped |


### Watching Movies
1. **Hover** over a movie card for 1 second
2. **Video preview** starts playing automatically
3. **Click Play** button to open full-screen player
4. **Press ESC** or click Back to return

### Keyboard Shortcuts
- `ESC` - Exit video player
- `SPACE` - Pause/Play video
- `M` - Mute/Unmute audio

---

## 🎨 Design Features

### Colors
- **Primary:** Netflix Red (#E50914)
- **Background:** Netflix Black (#141414)
- **Accent:** Dark Gray (#181818)

### Typography
- **Font Family:** -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto
- **Headers:** Bold, Large
- **Body:** Regular, Medium

### Animations
- Fade in/out transitions
- Scale hover effects
- Smooth video transitions
- Loading spinner animations

---

## 🐛 Troubleshooting

### Video Not Playing on Hover
- Check console for errors
- Ensure video URL is valid
- Try different video source
- Clear browser cache

### CORS Errors
- Verify `CORS_ALLOWED_ORIGINS` in Django settings
- Check backend is running on port 8000
- Ensure frontend is on port 3000

### TMDB API Errors
- Verify API key in `.env` file
- Check API key is active on TMDB
- Ensure internet connection

---

## 📝 Future Enhancements

- [ ] User authentication & profiles
- [ ] Real movie trailers from TMDB
- [ ] Search functionality
- [ ] Continue watching feature
- [ ] Rating & reviews
- [ ] Watchlist management
- [ ] Multiple video quality options
- [ ] Subtitle support
- [ ] Progressive Web App (PWA)

---

## 👨‍💻 Developer

**Your Name**
- Portfolio: https://syed-mahroof.github.io/My_Portfolio/
- LinkedIn: https://www.linkedin.com/in/syed-mahroof-449074269
- GitHub: https://github.com/syed-mahroof

---

## 📄 License

This project is created for interview purposes and educational use only.

---

## 🙏 Acknowledgments

- **TMDB** for movie data and posters
- **Google** for sample video files
- **Netflix** for design inspiration

---

## 📞 Support

For questions or issues, please contact:
- Email: syedmahroof2002@gmail.com
- GitHub Issues: [github.com/netflix-clone-prototype
/issues]

---

**Made with ❤️ for the Interview Task**
