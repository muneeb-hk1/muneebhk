export default function HeroDecorations() {
  return (
    <>
      <svg className="hero-ribbon ribbon-left" width="230" height="230" viewBox="0 0 230 230" fill="none" aria-hidden="true" focusable="false">
        <path d="M109 4C119 33 129 37 156 24C153 53 161 62 191 64C172 86 174 99 204 114C174 128 170 141 188 165C157 165 148 174 149 204C124 187 112 190 99 220C87 190 75 185 49 201C52 171 43 161 13 158C33 136 32 123 3 108C32 96 36 83 18 58C49 61 59 53 59 23C84 40 96 35 109 4Z" fill="#EBEEF4" />
        <path d="M211 197C214 207 217 210 227 213C217 216 214 219 211 229C208 219 205 216 195 213C205 210 208 207 211 197Z" transform="translate(-140 -3)" fill="#FF8A00" />
      </svg>
      <svg className="hero-ribbon ribbon-right" width="180" height="180" viewBox="0 0 180 180" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="sparkle-upper" x1="90" y1="0" x2="90" y2="90" gradientUnits="userSpaceOnUse"><stop stopColor="#B635FF" /><stop offset="1" stopColor="#8800E3" /></linearGradient>
          <linearGradient id="sparkle-lower" x1="90" y1="90" x2="90" y2="180" gradientUnits="userSpaceOnUse"><stop stopColor="#F5E3FF" /><stop offset="1" stopColor="#D189FF" /></linearGradient>
        </defs>
        <path d="M90 0C102 52 128 78 180 90H90V0Z" fill="url(#sparkle-upper)" />
        <path d="M0 90C52 78 78 52 90 0V90H0Z" fill="#D189FF" />
        <path d="M90 180C78 128 52 102 0 90H90V180Z" fill="#9600F1" />
        <path d="M180 90C128 102 102 128 90 180V90H180Z" fill="url(#sparkle-lower)" />
      </svg>
    </>
  );
}
