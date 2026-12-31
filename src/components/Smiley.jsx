import './Smiley.css'

export default function Smiley() {
  return (
    <div className="smiley-wrap" aria-hidden="true">
      <svg className="smiley-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Sketchy yellow circle — slightly irregular */}
        <path
          className="smiley-face"
          d="M40 8 C58 7, 73 20, 73 40 C73 60, 58 73, 40 73 C22 73, 7 60, 7 40 C7 20, 22 9, 40 8 Z"
          fill="#F5C842"
          stroke="#E6A800"
          strokeWidth="1.5"
        />
        {/* Left eye */}
        <circle className="smiley-eye smiley-eye--left"  cx="28" cy="34" r="3.5" fill="#2d2d2d" />
        {/* Right eye */}
        <circle className="smiley-eye smiley-eye--right" cx="52" cy="34" r="3.5" fill="#2d2d2d" />
        {/* Smile */}
        <path
          className="smiley-mouth"
          d="M 26 48 Q 40 60 54 48"
          stroke="#2d2d2d"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  )
}
