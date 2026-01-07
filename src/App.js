import React, { useState } from "react";

function Card({
  name,
  title,
  bio,
  imageUrl,
  videoUrl,
  badges = [],
  socialLeft = [],
  socialRight = [],
}) {
  const [hearts, setHearts] = useState([]);
  const [isHovering, setIsHovering] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleLikeClick = () => {
    if (!isLiked) {
      const newHeart = {
        id: Date.now() + Math.random(),
        left: Math.random() * 80 + 10,
      };
      setHearts([...hearts, newHeart]);

      setTimeout(() => {
        setHearts((prevHearts) =>
          prevHearts.filter((h) => h.id !== newHeart.id)
        );
      }, 3000);
    }
    setIsLiked(!isLiked);
  };

  return (
    <div className="card">
      {isHovering && videoUrl && (
        <video className="hover-video-overlay" src={videoUrl} autoPlay loop />
      )}
      <div
        className="top"
        style={{
          backgroundImage: `url(${imageUrl})`,
        }}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="social-buttons">
          {socialLeft.map((social, index) => (
            <a
              key={`${social.url}-${index}`}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label || "Social link"}
            >
              <i className={social.icon}></i>
            </a>
          ))}
        </div>
        <div className="social-buttons right">
          {socialRight.map((social, index) => (
            <a
              key={`${social.url}-${index}`}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label || "Social link"}
            >
              <i className={social.icon}></i>
            </a>
          ))}
        </div>
        <button
          className={`like ${isLiked ? "liked" : ""}`}
          aria-label="Like"
          onClick={handleLikeClick}
        >
          <i className="fas fa-heart"></i>
        </button>

        <div className="hearts-container">
          {hearts.map((heart) => (
            <div
              key={heart.id}
              className="floating-heart"
              style={{ left: `${heart.left}%` }}
            >
              <i className="fas fa-heart"></i>
            </div>
          ))}
        </div>
        {!isHovering && (
          <div className="text">
            <div className="name-wrapper">
              <span className="name">{name}</span>
              <i className="fas fa-check-circle"></i>
            </div>
            <span className="title">{title}</span>
          </div>
        )}
      </div>
      <div className="bottom">
        <p className="desc">{bio}</p>
        <div className="buttons">
          {badges.map((badge, index) => (
            <a
              key={`${badge.text}-${index}`}
              href={badge.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className={badge.icon}></i>
              <span className="height"> {badge.text}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function App() {
  const cardsData = [
    {
      name: "Ilay Riegrow",
      title: "Full Stack Developer",
      bio: "My name is Ilay Riegrow and I am a Developer. To say that I love software is an understatement, I spend every waking hour building something FUN & watching Tech Podcasts or attending Meetups & Conferences.",
      imageUrl:
        "https://i.pinimg.com/736x/4c/d4/6d/4cd46dc15dd724a04acbb1a44f9aded9.jpg",
      videoUrl: "/videos/video-card1.mp4",
      badges: [
        {
          icon: "fas fa-user-graduate",
          text: "PhD",
          link: "https://en.wikipedia.org/wiki/Doctor_of_Philosophy",
        },
        {
          icon: "fas fa-mountain",
          text: "Mountaineer",
          link: "https://en.wikipedia.org/wiki/Mountaineering",
        },
        {
          icon: "fas fa-cube",
          text: "3D Geek",
          link: "https://en.wikipedia.org/wiki/3D_computer_graphics",
        },
      ],
      socialLeft: [
        {
          icon: "fab fa-facebook-f",
          url: "https://facebook.com",
          label: "Facebook",
        },
        {
          icon: "fab fa-instagram",
          url: "https://instagram.com",
          label: "Instagram",
        },
        {
          icon: "fab fa-twitter",
          url: "https://twitter.com",
          label: "Twitter",
        },
      ],
      socialRight: [
        {
          icon: "fab fa-linkedin-in",
          url: "https://linkedin.com",
          label: "LinkedIn",
        },
        { icon: "fab fa-github", url: "https://github.com", label: "GitHub" },
      ],
    },
    {
      name: "Zhenya",
      title: "Creative Designer",
      bio: "Hi, I'm Zhenya! A passionate designer who loves creating beautiful and functional user experiences. I believe great design can change the world, one pixel at a time.",
      imageUrl:
        "https://i.pinimg.com/1200x/1c/f7/38/1cf738401c9b0cbe3eeef9c0af472490.jpg",
      videoUrl: "/videos/video-card2.mp4",
      badges: [
        {
          icon: "fas fa-paint-brush",
          text: "Artist",
          link: "https://en.wikipedia.org/wiki/Artist",
        },
        {
          icon: "fas fa-palette",
          text: "UI/UX",
          link: "https://www.interaction-design.org/literature/topics/ui-design",
        },
        {
          icon: "fas fa-camera",
          text: "Photographer",
          link: "https://en.wikipedia.org/wiki/Photography",
        },
      ],
      socialLeft: [
        {
          icon: "fab fa-facebook-f",
          url: "https://facebook.com",
          label: "Facebook",
        },
        {
          icon: "fab fa-instagram",
          url: "https://instagram.com",
          label: "Instagram",
        },
        {
          icon: "fab fa-twitter",
          url: "https://twitter.com",
          label: "Twitter",
        },
      ],
      socialRight: [
        {
          icon: "fab fa-linkedin-in",
          url: "https://linkedin.com",
          label: "LinkedIn",
        },
        { icon: "fab fa-github", url: "https://github.com", label: "GitHub" },
      ],
    },
    {
      name: "Caesar",
      title: "Digital Entrepreneur",
      bio: "I'm Caesar, an entrepreneur and innovator. My passion lies in building startups and creating digital products that solve real-world problems. Always learning, always growing.",
      imageUrl:
        "https://i.pinimg.com/736x/34/33/ca/3433ca2928f8e90d678a7f11bb8c6f57.jpg",
      videoUrl: "/videos/video-card3.mp4",
      badges: [
        {
          icon: "fas fa-rocket",
          text: "Founder",
          link: "https://en.wikipedia.org/wiki/Startup_company",
        },
        {
          icon: "fas fa-chart-line",
          text: "Investor",
          link: "https://en.wikipedia.org/wiki/Investment",
        },
        {
          icon: "fas fa-lightbulb",
          text: "Innovator",
          link: "https://en.wikipedia.org/wiki/Innovation",
        },
      ],
      socialLeft: [
        {
          icon: "fab fa-facebook-f",
          url: "https://facebook.com",
          label: "Facebook",
        },
        {
          icon: "fab fa-instagram",
          url: "https://instagram.com",
          label: "Instagram",
        },
        {
          icon: "fab fa-twitter",
          url: "https://twitter.com",
          label: "Twitter",
        },
      ],
      socialRight: [
        {
          icon: "fab fa-linkedin-in",
          url: "https://linkedin.com",
          label: "LinkedIn",
        },
        { icon: "fab fa-github", url: "https://github.com", label: "GitHub" },
      ],
    },
    {
      name: "Yeo Taeju",
      title: "Product Strategist",
      bio: "I'm Yeo Taeju, focused on crafting bold product visions, leading teams, and mentoring the next wave of builders.",
      imageUrl:
        "https://i.pinimg.com/736x/d6/ac/5b/d6ac5b02534dae9b621987da11e9cefb.jpg",
      videoUrl: "/videos/video-card4.mp4",
      badges: [
        {
          icon: "fas fa-chess-king",
          text: "Strategist",
          link: "https://en.wikipedia.org/wiki/Business_strategy",
        },
        {
          icon: "fas fa-users",
          text: "Leader",
          link: "https://en.wikipedia.org/wiki/Leadership",
        },
        {
          icon: "fas fa-hands-helping",
          text: "Mentor",
          link: "https://en.wikipedia.org/wiki/Mentorship",
        },
      ],
      socialLeft: [
        {
          icon: "fab fa-facebook-f",
          url: "https://facebook.com",
          label: "Facebook",
        },
        {
          icon: "fab fa-instagram",
          url: "https://instagram.com",
          label: "Instagram",
        },
        {
          icon: "fab fa-twitter",
          url: "https://twitter.com",
          label: "Twitter",
        },
      ],
      socialRight: [
        {
          icon: "fab fa-linkedin-in",
          url: "https://linkedin.com",
          label: "LinkedIn",
        },
        { icon: "fab fa-github", url: "https://github.com", label: "GitHub" },
      ],
    },
  ];

  return (
    <div className="cards-container">
      {cardsData.map((card, index) => (
        <Card
          key={index}
          name={card.name}
          title={card.title}
          bio={card.bio}
          imageUrl={card.imageUrl}
          videoUrl={card.videoUrl}
          badges={card.badges}
          socialLeft={card.socialLeft}
          socialRight={card.socialRight}
        />
      ))}
    </div>
  );
}

export default App;
