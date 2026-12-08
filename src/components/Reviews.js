"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const reviews = [
  {
    name: "Customer Name 1",
    initial: "R",
    location: "Chennai",
    service: "House Shifting",
    review:
      "The team provided excellent packing and moving services. All our household items were handled carefully and delivered safely.",
  },
  {
    name: "Customer Name 2",
    initial: "S",
    location: "Medavakkam, Chennai",
    service: "Office Relocation",
    review:
      "Very good experience with V1 Packers & Movers. The team was punctual, friendly and completed our office relocation smoothly.",
  },
  {
    name: "Customer Name 3",
    initial: "A",
    location: "Velachery, Chennai",
    service: "Bike Transportation",
    review:
      "My bike was transported safely and delivered on time. The packing quality was good and the overall service was satisfactory.",
  },
  {
    name: "Customer Name 4",
    initial: "K",
    location: "Tambaram, Chennai",
    service: "Car Transportation",
    review:
      "Good coordination and professional handling. The team kept me informed throughout the transportation process.",
  },
  {
    name: "Customer Name 5",
    initial: "M",
    location: "Sholinganallur, Chennai",
    service: "Packing Services",
    review:
      "The packing team handled our furniture and fragile items with care. Everything was packed neatly.",
  },
  {
    name: "Customer Name 6",
    initial: "V",
    location: "OMR, Chennai",
    service: "Domestic Moving",
    review:
      "A smooth relocation experience. The team was helpful, professional and made our long-distance move easier.",
  },
];

function GoogleLogo() {
  return (
    <div className="google-wordmark" aria-label="Google">
      <span className="google-blue">G</span>
      <span className="google-red">o</span>
      <span className="google-yellow">o</span>
      <span className="google-blue">g</span>
      <span className="google-green">l</span>
      <span className="google-red">e</span>
    </div>
  );
}

function StarRating() {
  return (
    <div className="review-stars" aria-label="5 stars">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star}>★</span>
      ))}
    </div>
  );
}

function LikeIcon({ liked }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-6 h-6"
      fill={liked ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path
        d="M7 10v11H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3Zm0 0 5-8a3 3 0 0 1 2 3v3h5.5a2 2 0 0 1 2 2l-1.5 9a2 2 0 0 1-2 2H7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Reviews() {
  const [isLiked, setIsLiked] = useState(false);


const [totalLikes, setTotalLikes] = useState(60);

// Load saved likes when the component opens
useEffect(() => {
  const savedLikes = localStorage.getItem("v1-review-likes");
  const savedLiked = localStorage.getItem("v1-review-liked");

  if (savedLikes !== null) {
    setTotalLikes(Number(savedLikes));
  }

  if (savedLiked === "true") {
    setIsLiked(true);
  }
}, []);

// Like and unlike reviews
const handleOverallLike = () => {
  if (isLiked) {
    const updatedLikes = totalLikes - 1;

    setTotalLikes(updatedLikes);
    setIsLiked(false);

    localStorage.setItem("v1-review-likes", updatedLikes);
    localStorage.setItem("v1-review-liked", "false");
  } else {
    const updatedLikes = totalLikes + 1;

    setTotalLikes(updatedLikes);
    setIsLiked(true);

    localStorage.setItem("v1-review-likes", updatedLikes);
    localStorage.setItem("v1-review-liked", "true");
  }
};


  // Demo starting count


 

  // Replace with your actual Google Business Profile review URL.
  const googleReviewUrl =
    "https://search.google.com/local/writereview?placeid=YOUR_GOOGLE_PLACE_ID";

  return (
    <section id="reviews" className="reviews-section relative overflow-hidden">

      {/* BACKGROUND DECORATION */}
      <div className="reviews-decoration reviews-decoration-one" />
      <div className="reviews-decoration reviews-decoration-two" />

      <div className="reviews-container relative z-10">

        {/* SECTION HEADING */}
        <div className="reviews-heading">

          <span className="reviews-label">
            <span className="reviews-label-dot" />
            CUSTOMER EXPERIENCES
          </span>

          <h2>
            Real Experiences,
            <span> Happy Moves.</span>
          </h2>

          <p>
            Every successful move matters to us. Discover what customers
            appreciate about our packing and relocation services.
          </p>

        </div>

        {/* GOOGLE RATING PANEL */}
        <div className="google-rating-panel">

          <div className="google-rating-info">

            <div className="google-logo-box">
              <GoogleLogo />
            </div>

            <div>
              <h3>Google Reviews</h3>
              <p>Customer feedback and experiences</p>
            </div>

          </div>

          <div className="google-rating-stars">
            <StarRating />
            <p>Customer ratings</p>
          </div>

          <a
            href={googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="write-google-review"
          >
            Write a Review ↗
          </a>

        </div>

        {/* REVIEW CARDS */}
        <div className="reviews-grid">

          {reviews.map((review, index) => (

            <article
              key={index}
              className="google-review-card"
              style={{ animationDelay: `${index * 120}ms` }}
            >

              {/* CARD HEADER */}
              <div className="review-card-header">
                <GoogleLogo />
                <span className="review-quote">❝</span>
              </div>

              {/* STARS */}
              <div className="review-card-stars">
                <StarRating />
              </div>

              {/* SERVICE */}
              <div className="review-service">
                <span>{review.service}</span>
              </div>

              {/* REVIEW CONTENT */}
              <p className="review-description">
                "{review.review}"
              </p>

              {/* CUSTOMER DETAILS */}
              <div className="review-customer">

                <div className="review-avatar">
                  {review.initial}
                </div>

                <div className="review-customer-info">
                  <h4>{review.name}</h4>
                  <p>{review.location}</p>
                </div>

                <span className="review-verified">✓</span>

              </div>

              <div className="review-bottom-line" />

            </article>

          ))}

        </div>

        {/* ONE COMMON LIKE BUTTON */}
        {/* <div className="overall-review-like">

          <h3>Found These Reviews Helpful?</h3>

          <p>
            Like our customer experiences and support V1 Packers & Movers.
          </p>

          <button
            type="button"
            onClick={handleOverallLike}
            className={`overall-like-btn ${isLiked ? "liked" : ""}`}
            aria-pressed={isLiked}
          >

            <LikeIcon liked={isLiked} />

            <span>{isLiked ? "Liked" : "Like Reviews"}</span>

            <span className="overall-like-count">
              {totalLikes}
            </span>

          </button>

          <span className="overall-like-caption">
            People found our reviews helpful
          </span>

        </div> */}

        {/* BOTTOM CTA */}
        <div className="reviews-bottom-cta">

          <h3>Your Experience Matters to Us.</h3>

          <p>
            Choose V1 Packers & Movers for your next relocation.
          </p>

          <div className="reviews-cta-buttons">

            <Link
              href="/contact"
              className="review-primary-btn"
            >
              Plan Your Move →
            </Link>

            <a
              href={googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="review-secondary-btn"
            >
              <GoogleLogo />
              Write a Google Review ↗
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}