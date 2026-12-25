<template>
  <!-- Logolar metin ve basit şekillerle çizilmiştir; her kutu 80x46 birimdir -->
  <ul class="cards" aria-label="Geçerli kartlar">
    <li>
      <svg viewBox="0 0 80 46" role="img" aria-label="Visa">
        <text x="40" y="30.500" fill="#1f3fb5" font-size="21" font-weight="900" font-style="italic" text-anchor="middle" textLength="46" lengthAdjust="spacingAndGlyphs">VISA</text>
      </svg>
    </li>
    <li>
      <svg viewBox="0 0 80 46" role="img" aria-label="Mastercard">
        <circle cx="34" cy="20" r="9.500" fill="#eb001b" />
        <circle cx="46" cy="20" r="9.500" fill="#f79e1b" />
        <path fill="#ff5f00" d="M40 12.600a9.500 9.500 0 0 1 0 14.800 9.500 9.500 0 0 1 0-14.800z" />
        <text x="40" y="37" fill="#222" font-size="6.500" font-weight="500" text-anchor="middle">mastercard</text>
      </svg>
    </li>
    <li>
      <svg viewBox="0 0 80 46" role="img" aria-label="Troy">
        <text x="16" y="29" fill="#4d5a63" font-size="24" font-weight="900" letter-spacing="-0.500">tr</text>
        <circle cx="43" cy="22.500" r="5.500" fill="none" stroke="#17b5c4" stroke-width="3.800" />
        <text x="49" y="29" fill="#4d5a63" font-size="24" font-weight="900">y</text>
        <circle cx="64.500" cy="28" r="1.500" fill="#17b5c4" />
        <text x="40" y="39.500" fill="#4d5a63" font-size="4" text-anchor="middle">TÜRKİYE'NİN ÖDEME YÖNTEMİ</text>
      </svg>
    </li>
    <li>
      <svg viewBox="0 0 80 46" role="img" aria-label="Yapı Kredi World">
        <text x="69" y="19" fill="#1b3c8c" font-size="7" font-weight="700" text-anchor="end">YapıKredi</text>
        <text x="40" y="32" fill="#6b1f7c" font-size="16" font-weight="900" text-anchor="middle" textLength="59" lengthAdjust="spacingAndGlyphs">WORLD</text>
      </svg>
    </li>
    <li>
      <svg viewBox="0 0 80 46" role="img" aria-label="Paraf">
        <text x="40" y="31" fill="#2aa9cf" class="script" font-size="26" text-anchor="middle">Paraf.</text>
      </svg>
    </li>
    <li>
      <svg viewBox="0 0 80 46" role="img" aria-label="Axess">
        <text x="40" y="29.500" fill="#111" font-size="21" font-weight="500" text-anchor="middle" textLength="66" lengthAdjust="spacingAndGlyphs">axess</text>
      </svg>
    </li>
    <li>
      <svg viewBox="0 0 80 46" role="img" aria-label="Garanti Bonus">
        <text x="66" y="17" fill="#1d7a4d" font-size="7.500" font-weight="500" text-anchor="end">Garanti</text>
        <path fill="#1d7a4d" d="M34 16c0-3 2-4 4-4 0 3-1 4-4 4zm0 0c0-3-2-4-4-4 0 3 1 4 4 4z" />
        <circle cx="16" cy="26" r="5.500" fill="#d8232a" />
        <text x="22" y="33" fill="#56a53a" font-size="19" font-weight="900" textLength="46" lengthAdjust="spacingAndGlyphs">bonus</text>
      </svg>
    </li>
    <li>
      <svg viewBox="0 0 80 46" role="img" aria-label="Maximum">
        <text x="40" y="28" fill="#c2188b" font-size="15" font-weight="700" font-style="italic" text-anchor="middle" textLength="57" lengthAdjust="spacingAndGlyphs">ma<tspan fill="#e6007e" font-weight="900">x</tspan>imum</text>
      </svg>
    </li>
    <li>
      <svg viewBox="0 0 80 46" role="img" aria-label="QNB">
        <path stroke="#1c2b5e" stroke-width="2.200" stroke-linecap="round" d="M18 16v14M11 23h14M13 18l10 10M23 18 13 28" />
        <circle cx="18" cy="23" r="2.200" fill="#fff" />
        <text x="30" y="29.500" fill="#1c2b5e" font-size="18" font-weight="700" textLength="38" lengthAdjust="spacingAndGlyphs">QNB</text>
      </svg>
    </li>
    <li>
      <svg viewBox="0 0 92 46" role="img" aria-label="Advantage">
        <text x="46" y="28" fill="#ee7623" font-size="17" font-weight="700" text-anchor="middle" textLength="86" lengthAdjust="spacingAndGlyphs">advantage</text>
      </svg>
    </li>
    <li>
      <svg viewBox="0 0 80 46" role="img" aria-label="Ziraat Bankkart">
        <path fill="#e30613" d="M9 13h4v1.500l-2.500 4H13V20H8.500v-1.500l2.500-4H9z" />
        <text x="15" y="19" fill="#e30613" font-size="6">Ziraat Bankası</text>
        <text x="40" y="32" fill="#e30613" font-size="17" font-weight="700" text-anchor="middle" textLength="69" lengthAdjust="spacingAndGlyphs">bankkart</text>
      </svg>
    </li>
  </ul>
</template>

<style scoped>
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

li {
  background: #fff;
}

svg {
  display: block;
  height: 47px;
}

.script {
  font-family: 'Brush Script MT', 'Segoe Script', cursive;
}
</style>
