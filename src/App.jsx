import './App.css'

function App() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">BlogCraft<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#explore">Explore</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Get Started</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tag">WELCOME TO BLOGCRAFT</span>

          <h1>
            Share Your Ideas.<br />
            <span>Inspire The World.</span>
          </h1>

          <p>
            Discover amazing stories, explore fresh ideas,
            and share your knowledge with the world.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Explore Blogs →</button>
            <button className="secondary-btn">Start Writing</button>
          </div>

          <div className="hero-info">
            <div>
              <h3>500+</h3>
              <p>Articles</p>
            </div>
            <div>
              <h3>100+</h3>
              <p>Writers</p>
            </div>
            <div>
              <h3>10K+</h3>
              <p>Readers</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800"
            alt="Writing and blogging"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="categories" id="categories">
        <h2>Explore Categories</h2>
        <p>Find stories that match your interests.</p>

        <div className="category-container">
          <div className="category-card">💻 Technology</div>
          <div className="category-card">🤖 Artificial Intelligence</div>
          <div className="category-card">📚 Education</div>
          <div className="category-card">✈️ Travel</div>
        </div>
      </section>

      {/* Latest Blogs */}
      <section className="latest" id="explore">
        <h2>Latest Articles</h2>
        <p>Discover our latest stories and insights.</p>

        <div className="blog-container">

          <div className="blog-card">
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=500"
              alt="Technology"
            />
            <div className="blog-content">
              <span>TECHNOLOGY</span>
              <h3>The Future of Technology</h3>
              <p>Explore how modern technology is transforming our lives.</p>
              <a href="#about">Read More →</a>
            </div>
          </div>

          <div className="blog-card">
            <img
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500"
              alt="Artificial Intelligence"
            />
            <div className="blog-content">
              <span>ARTIFICIAL INTELLIGENCE</span>
              <h3>Understanding Artificial Intelligence</h3>
              <p>Discover the exciting world of AI and its applications.</p>
              <a href="#about">Read More →</a>
            </div>
          </div>

          <div className="blog-card">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500"
              alt="Programming"
            />
            <div className="blog-content">
              <span>EDUCATION</span>
              <h3>Learn Programming Easily</h3>
              <p>Start your coding journey with simple learning tips.</p>
              <a href="#about">Read More →</a>
            </div>
          </div>

        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <h2>Your Ideas Deserve To Be Shared.</h2>
        <p>
          BlogCraft is a creative platform where everyone
          can write, share ideas and inspire others.
        </p>
        <button className="primary-btn">Start Your Journey →</button>
      </section>

      {/* Footer */}
      <footer>
        <h2>BlogCraft<span>.</span></h2>
        <p>Write. Share. Inspire.</p>
        <p>© 2026 BlogCraft. All Rights Reserved.</p>
      </footer>

    </div>
  )
}

export default App