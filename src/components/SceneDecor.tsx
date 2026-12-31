/** Original vector flourishes. All decorations are hidden from assistive technology. */
export default function SceneDecor() {
  return (
    <div className="scene-decor" aria-hidden="true">
      <div className="aurora aurora-rose" /><div className="aurora aurora-lilac" />
      <div className="aurora aurora-peach" />
      <div className="celestial-arc arc-one" /><div className="celestial-arc arc-two" />
      <svg className="botanical botanical-left" viewBox="0 0 180 300" fill="none">
        <path d="M35 300C110 235 24 124 122 30M65 249C28 249 12 225 11 198C43 203 66 224 65 249ZM67 214C100 205 126 215 137 234C103 243 81 231 67 214ZM64 172C39 156 37 133 43 113C67 129 75 151 64 172ZM75 128C99 102 123 99 147 108C126 133 101 139 75 128ZM95 79C81 58 86 37 99 24C114 44 111 67 95 79Z" />
        <path className="rose-flower" d="M122 31C102 20 111 1 127 10C140-6 157 9 146 24C162 32 150 50 136 42C124 57 109 43 122 31ZM122 31C120 17 140 12 141 26C146 39 128 43 122 31Z" />
      </svg>
      <svg className="botanical botanical-right" viewBox="0 0 180 300" fill="none">
        <path d="M35 300C110 235 24 124 122 30M65 249C28 249 12 225 11 198C43 203 66 224 65 249ZM67 214C100 205 126 215 137 234C103 243 81 231 67 214ZM64 172C39 156 37 133 43 113C67 129 75 151 64 172ZM75 128C99 102 123 99 147 108C126 133 101 139 75 128ZM95 79C81 58 86 37 99 24C114 44 111 67 95 79Z" />
        <path className="rose-flower" d="M122 31C102 20 111 1 127 10C140-6 157 9 146 24C162 32 150 50 136 42C124 57 109 43 122 31ZM122 31C120 17 140 12 141 26C146 39 128 43 122 31Z" />
      </svg>
    </div>
  );
}
