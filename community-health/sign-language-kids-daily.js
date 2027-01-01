const SignKidsDailyArt = (() => {
  const palette = {
    outline: '#24354c', skin: '#e5a173', crease: '#a05f48', hair: '#353146', clothing: '#17827c', shadow: '#136764', arrow: '#ab3449',
  };

  function arms(start, bend, wrist) {
    const d = `M${start} Q${bend} ${wrist}`;
    return `<path d="${d}" fill="none" stroke="${palette.outline}" stroke-width="27" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="${palette.clothing}" stroke-width="22" stroke-linecap="round"/>`;
  }

  function head(x, y, view, mood) {
    const lips = { happy: 'M-9 16q9 9 18 0', sad: 'M-8 20q8-6 16 0', afraid: 'M-4 19q1-7 5-5 4 2 2 7-5 3-7-2', neutral: 'M-7 17q7 4 14 0' };
    const brows = mood === 'sad' ? 'M-21-6l12-4m18 0 12 4' : 'M-20-7q6-3 12 0m15 0q6-3 12 0';
    if (view === 'front') {
      return `<g transform="translate(${x} ${y})" stroke="${palette.outline}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-28 0q-12-8-11 6 0 10 12 11m55-17q12-8 11 6 0 10-12 11" fill="${palette.skin}"/>
        <path d="M-28-9q0-29 28-29t28 29v20q-1 23-28 30-27-7-28-30z" fill="${palette.skin}"/>
        <path d="M-29-4q-7-19 6-29 6-12 22-11 17-4 27 11 8 9 4 27l-7-6-3-12q-14 8-28 4-8 11-21 16z" fill="${palette.hair}"/>
        <path d="${brows} M0 5l-2 7h4" fill="none"/><circle cx="-13" cy="1" r="2.25" stroke="none" fill="${palette.outline}"/><circle cx="13" cy="1" r="2.25" stroke="none" fill="${palette.outline}"/>
        <path d="${lips[mood]}" fill="none" stroke="${palette.crease}"/>
      </g>`;
    }
    return `<g transform="translate(${x} ${y}) ${view === 'left' ? 'scale(-1 1)' : ''}" stroke="${palette.outline}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-28 30q-11-21-4-48 6-23 31-21 25 2 31 25l3 14 9 10q1 3-3 4l-7 1q-1 16-11 22-23 9-49-7z" fill="${palette.skin}"/>
      <path d="M-33 14q-7-17-3-29 4-22 20-24 15-8 31 3l11 12q-21 8-43-2l-6 31z" fill="${palette.hair}"/>
      <path d="M-15 8q-12-10-14 4 0 10 12 9m36-26q5-3 10 0m-9 28q5 3 10 0" fill="none"/>
      <circle cx="25" cy="3" r="2.2" stroke="none" fill="${palette.outline}"/>
    </g>`;
  }

  function person(x = 150, view = 'front', mood = 'neutral', y = 78) {
    return `<path d="M${x - 19} 127q-46 0-52 43l-2 45h146l-2-45q-6-43-52-43z" fill="${palette.clothing}" stroke="${palette.outline}" stroke-width="3"/>
      <path d="M${x - 53} 178l-2 29m106-29 2 29" fill="none" stroke="${palette.shadow}" stroke-width="3" stroke-linecap="round"/>
      <path d="M${x - 12} 109v23q12 10 24 0v-23z" fill="${palette.skin}" stroke="${palette.outline}" stroke-width="2.6"/>
      ${head(x, y, view, mood)}`;
  }

  // Each hand starts at its wrist and points right in local coordinates. Rotation and reflection set the pictured pose.
  const shape = {
    ring: ['M0-9l10-6 15-11q4-3 6 0 2 3-1 6l-7 7 21-6q5-1 6 3 1 4-4 5l-16 4 25 1q5 0 5 4 0 4-5 4l-22-1 9 4q5-3 10 0 8 4 3 12-4 5-12 5-11 0-17-8L0 8z M39 10q0 4 5 4 5 0 7-3 0-4-5-4-5 0-7 3z', 'M17-8q5 3 8 6m-14 6q5 4 10 3'],
    outerFingers: ['M0-9l12-5 12-6 20-7q5-2 7 2 1 3-4 6l-15 7q8 0 9 5 1 4-3 7l17 3q6 1 5 5-1 5-6 4l-23-3q3 4-1 8-7 4-17-1L0 8z', 'M17-9q4 4 10 2m-8 0q3 9 12 10m-17 3q6 4 10 3'],
    beak: ['M0-9l11-6q8-6 16-5l21-1q6 0 6 4 0 4-5 4l-16 1-6 5q0 3 8 2l9-2q6-1 6 3 1 4-5 6l-15 3q1 5-6 8-10 3-17-4L0 8z', 'M12-9q6 1 10 5m-10 4q6 4 10 3'],
    flat: ['M0-8Q12-14 20-12l16-2q4 0 4 3 3 1 1 4 3 2 0 5 2 2 0 5l-17 2-6 5q-6 3-9-1L0 8z', 'M23-7l15-2m-15 7 16-2M22 3l13-1'],
    flatThumb: ['M0-8q10-5 20-5l20-2q5 0 5 4 0 3-4 4l-15 1 18-1q5 0 5 4t-5 4l-19 1 18-1q5 0 5 4 0 3-5 4l-18 1 12 0q5 0 5 4t-6 4l-16-1q0 8-6 11-4 2-6-2l2-9q-5 1-9-2L0 8z', 'M25-8l12-1m-12 7 15-1m-14 7 13-1m-23 9q-2-6 2-10'],
    point: ['M0-8l9-4 10 1 19-3q5 0 5 3 0 4-5 5l-14 3q8 0 5 6 4 4 0 7-6 6-16 2L0 8z', 'M18 0q4 5 9 4m-12 1q4 4 9 4'],
    pair: ['M0-9l12-4 8 2 16-7q4-2 6 1 1 3-2 5l-15 8 18-1q5-1 5 3 0 4-5 4l-20 2q6 1 5 5-2 7-14 6L0 8z', 'M14-1q4 5 10 5m-10 4q6 5 13 1'],
    fist: ['M0-9l13-5q7-4 13-1 7 1 6 8 3 3 0 7 1 6-4 9-7 5-14 2L0 9z', 'M15-3q4-4 9-3l6 3m-14 5q4-3 11-1m-9 7q6 1 10-2'],
    hook: ['M0-9l9-6q9-4 18-1l11 3q5 1 4 5-1 4-5 3l-12-2q-5 0-6 4 1 4 4 5l13 2q5 0 5 4-1 3-5 3l-17-2-7 4L0 8z', 'M13-6l5 4m-7 1 5 5'],
    spread: ['M0-8l9-7 6-10q2-4 5-2 4 2 2 6l-2 7 16-11q3-2 5 1 2 3-2 5L27-9l20-3q4 0 4 3t-4 4L30-2l17 5q3 1 2 4-1 3-5 2l-18-4 10 9q3 3 0 5-2 2-5-1l-14-9L0 8z', 'M17-8q5 3 5 10m1-9q3 0 5 5'],
    cupped: ['M0-10l9-3 3-5 8-6q5-3 7 0 1 2-2 4l-5 5 10-4q4-1 6 2 2 3-2 5l-7 4 8-2q5 0 5 4 0 2-4 4l-7 2 6 1q4 0 4 3-1 3-4 3l-12 2-8 4L0 8z', 'M14 1q8-7 15-8m-12 13 12-4'],
    grip: ['M0-9l10-7q8-7 16-1l10 8q5 4 3 8-1 4-7 1l-5-3q3 8-2 12-7 6-16 2L0 8z', 'M12-10q10-2 17 9m-17-2q6-1 12 4M12 3q5 0 10 3'],
    ballGrip: ['M0-8l8-10 5-10q3-5 7-2 3 2 0 7l-4 9 16-10q5-3 8 1 2 3-3 6l-14 10 19-4q5-1 7 3 0 4-5 5l-15 4 11 4q4 2 3 5-2 4-7 2l-12-4q-4 4-1 6l8 7q4 3 0 6-3 2-7-1L8 13 0 8z', 'M11-12q2 7 9 10m-9 1q4 7 10 7'],
    bookCurve: ['M0-9l10-7q8-8 22-8l12 3q5 1 4 5-1 3-6 2l-12-2q-8 1-10 6-3 5 2 8 6 4 13 2l8-1q5 0 5 4 0 3-4 4l-15 3q-8 1-16-3L0 8z', 'M24-18l12 1m-14 2 10 1m-20 7q5 3 7 9'],
    strapGrip: ['M0-9l10-6q5-6 14-4l11 4q5 2 4 6-1 3-5 3l-15-2 13 5q4 2 2 5-1 3-5 2l-13-4 7 6 13 1q5 0 5 4-1 4-5 4l-14-1-12-6L0 8z', 'M12-10q4 2 7 2m-8 8 5 4'],
  };

  function hand(kind, x, y, rotation = 0, reflected = false, palm = false) {
    const [outline, folds] = shape[kind];
    return `<g transform="translate(${x} ${y}) rotate(${rotation}) ${reflected ? 'scale(1 -1)' : ''}" stroke-linejoin="round" stroke-linecap="round">
      <path d="${outline}" fill="${palette.skin}" stroke="${palette.outline}" stroke-width="2.6"/>
      <path d="${folds}${palm ? ' M6-3q5-6 12-4m-12 12q7 2 12-2' : ''}" fill="none" stroke="${palette.crease}" stroke-width="1.5"/>
    </g>`;
  }

  function arrow(path, ends, dashed = false) {
    return `<path d="${path}" fill="none" stroke="${palette.arrow}" stroke-width="3.4" stroke-linecap="round" ${dashed ? 'stroke-dasharray="4 4"' : ''}/>
      ${ends.map(([x, y, angle]) => `<path d="M0 0l-9-5v10z" transform="translate(${x} ${y}) rotate(${angle})" fill="${palette.arrow}"/>`).join('')}`;
  }

  function stationary(x, y) {
    return `<g transform="translate(${x} ${y})" stroke="${palette.outline}" stroke-width="2">
      <circle r="8" fill="#f4effd"/><path d="m-3.5-3.5 7 7m0-7-7 7"/>
    </g>`;
  }

  function headache() {
    const frames = [
      `${person(156)}${arms('110 144', '62 138', '88 94')}${hand('point', 88, 94, -28)}`,
      `${person(168)}${arms('126 146', '72 165', '89 122')}
        ${hand('spread', 89, 122, -76, false, true)}
        ${arrow('M128 73v40', [[128,73,-90],[128,113,90]], true)}`,
    ];
    return frames.map((frame, index) => {
      const x = 7 + 146 * index;
      return `<rect x="${x}" y="16" width="140" height="186" rx="14" fill="#fcf8ff"/>
        <g transform="translate(${x - 3} 58) scale(.59)">${frame}</g>
        <circle cx="${x + 18}" cy="35" r="11" fill="${palette.clothing}"/>
        <text x="${x + 18}" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="white">${index + 1}</text>`;
    }).join('');
  }

  const drawings = {
    tall: () => `${person(165)}
      ${arms('119 145', '73 182', '103 122')}${hand('flat', 103, 122, -90)}
      ${arrow('M77 124V72', [[77,72,-90]])}`,
    short: () => `${person(165)}
      ${arms('119 145', '69 191', '83 150')}
      <path d="M74 152Q72 145 68 139Q64 134 66 126Q64 122 67 119Q71 115 75 117Q80 111 86 115Q91 111 97 116Q104 115 105 121Q104 132 98 140Q94 145 92 153Z"
        fill="${palette.skin}" stroke="${palette.outline}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M68 124q3-2 5 1m4-6q2 1 2 5m7-6q2 1 2 5m8-4q2 2 2 4m-22 13q6 3 11 0"
        fill="none" stroke="${palette.crease}" stroke-width="1.5" stroke-linecap="round"/>`,
    headache,
    happy: () => `${person(150, 'front', 'happy')}
      ${arms('106 144', '78 193', '98 166')}${arms('194 144', '223 193', '202 166')}
      ${hand('spread', 98, 166, -30)}${hand('spread', 202, 166, 210, true)}
      ${arrow('M147 184h-30m36 0h30', [[117,184,180],[183,184,0]])}`,
    sad: () => `${person(158, 'left', 'sad')}${arms('117 150', '88 166', '96 137')}
      ${hand('point', 96, 137, -52)}${arrow('M110 99l-20 18', [[90,117,138]])}
      <path d="M86 113l8 8" stroke="${palette.arrow}" stroke-width="3" stroke-linecap="round"/>`,
    afraid: () => `${person(150, 'front', 'afraid')}
      ${arms('105 148', '77 151', '103 156')}${arms('195 151', '202 198', '157 190')}
      ${hand('flat', 159, 190, 179, true, true)}${hand('pair', 103, 151, 72)}
      ${arrow('M133 155h18m-13 11h-15', [[151,155,0],[123,166,180]])}${stationary(168, 196)}`,
    tired: () => `${person(172, 'left')}
      ${arms('208 143', '214 204', '103 186')}${hand('fist', 105, 189, 178, true)}
      ${arms('123 145', '94 173', '96 161')}${hand('fist', 98, 158, -68)}
      ${arrow('M111 155q7-11 14 0t14 0 14 0 14 0', [[167,155,45]])}`,
    hear: () => `${person(166, 'right')}${arms('119 146', '94 174', '113 140')}
      ${hand('cupped', 113, 140, -83, false, true)}`,
    wake: () => `${person(171)}${arms('126 145', '89 147', '101 98')}
      ${hand('hook', 101, 98, -12, false, true)}
      ${arrow('M145 78l4 27', [[145,78,-99],[149,105,81]])}
      <path d="M141 92l12-2" stroke="${palette.arrow}" stroke-width="3" stroke-linecap="round"/>`,
    open: () => `${person()}${arms('108 145', '106 196', '73 173')}${arms('192 145', '194 196', '227 173')}
      ${hand('flat', 74, 171, 195, true, true)}${hand('flat', 226, 171, -15, false, true)}
      ${arrow('M142 182q-24 12-48-3m64 3q24 12 48-3', [[94,179,-148],[206,179,-32]])}
      <circle cx="142" cy="182" r="3.6" fill="${palette.arrow}"/><circle cx="158" cy="182" r="3.6" fill="${palette.arrow}"/>`,
    close: () => `${person()}${arms('107 144', '89 170', '109 177')}${arms('193 144', '211 170', '191 177')}
      ${hand('flat', 109, 177, 0)}${hand('flat', 191, 177, 180, true)}`,
    help: () => `${person(196, 'left')}${arms('215 152', '191 202', '122 188')}${hand('flat', 122, 188, 187, true, true)}
      ${arms('161 141', '145 172', '122 173')}${hand('flat', 122, 173, 173)}
      ${arrow('M119 152h-39', [[80,152,180]])}
      <path d="M119 145v14" stroke="${palette.arrow}" stroke-width="3" stroke-linecap="round"/>`,
    'break-apart': () => `${person()}
      ${arms('105 145', '76 182', '94 182')}${arms('195 145', '224 182', '206 182')}
      ${hand('fist', 94, 184, -28)}${hand('fist', 206, 184, 208, true)}
      ${arrow('M144 155q-19-20-29 9m41-9q19-20 29 9', [[115,164,110],[185,164,70]])}
      <circle cx="144" cy="155" r="3.6" fill="${palette.arrow}"/><circle cx="156" cy="155" r="3.6" fill="${palette.arrow}"/>`,
    eraser: () => `${person()}
      ${arms('195 143', '226 194', '143 166')}${hand('flatThumb', 143, 166, -12, true, true)}
      ${arms('106 145', '83 189', '107 175')}${hand('point', 107, 175, -13)}
      ${arrow('M150 140l38 9', [[150,140,193],[188,149,13]], true)}`,
    'board-eraser': () => `${person(175)}
      ${arms('126 145', '75 183', '90 104')}${hand('fist', 90, 104, -69)}
      ${arrow('M69 65H120', [[69,65,180],[120,65,0]], true)}`,
    'school-question': () => `${person(174)}${arms('136 139', '88 178', '91 122')}
      ${hand('point', 91, 122, -85, false, true)}
      <text x="88" y="60" fill="${palette.outline}" font-size="27" font-weight="700" text-anchor="middle">؟</text>`,
    silent: () => `${person(143, 'right')}${arms('109 149', '140 189', '166 139')}
      ${hand('point', 166, 139, -78)}`,
    think: () => `${person(157, 'right')}${arms('112 145', '75 151', '92 116')}
      ${hand('point', 92, 116, -43)}${arrow('M99 104a17 17 0 1 1 16 15', [[115,119,173]])}`,
    bathe: () => `${person(151, 'front', 'neutral', 81)}
      ${arms('108 145', '40 108', '108 41')}${hand('flat', 108, 41, -6)}
      ${arms('194 146', '213 194', '170 172')}${hand('flatThumb', 170, 172, 180)}
      ${arrow('M147 36c-29 0-31-22 2-22 30 0 29 22 4 22', [[153,36,180]])}
      ${arrow('M183 157c24 15 8 42-14 41-32-1-36-32-11-41q8-3 19-1', [[177,156,6]])}`,
    football: () => `${person()}${arms('105 145', '96 156', '118 197')}${hand('fist', 118, 194, -27)}
      ${arms('195 145', '205 155', '167 170')}${hand('flat', 167, 170, 177)}
      ${arrow('M99 204q27 16 47-11', [[146,193,-55]])}
      <circle cx="99" cy="204" r="3.6" fill="${palette.arrow}"/>${stationary(184, 174)}`,
    basketball: () => `${person(176, 'left', 'neutral', 90)}
      ${arms('213 145', '191 199', '126 183')}${hand('cupped', 126, 183, 172, true, true)}
      ${arms('134 145', '112 80', '100 61')}${hand('cupped', 100, 61, 183, false)}
      ${arrow('M124 64q-12-31-44-22', [[80,42,162]])}`,
    'sports-field': () => `${person()}${arms('105 145', '64 142', '74 169')}${arms('195 145', '236 142', '226 169')}
      ${hand('point', 74, 169, 72)}${hand('point', 226, 169, 108, true)}`,
    smell: () => `${person()}${arms('106 145', '98 181', '142 136')}
      ${hand('point', 142, 136, -72)}`,
    like: () => `${person()}${arms('108 145', '79 200', '144 166')}
      ${hand('flat', 144, 166, -23)}${arms('192 145', '225 192', '190 170')}
      ${hand('flat', 190, 170, 186, true)}`,
    call: () => `${person(168, 'left')}${arms('126 146', '73 133', '84 106')}
      ${hand('flatThumb', 84, 106, -69, false, true)}`,
    stand: () => `${person()}${arms('195 146', '212 211', '171 190')}
      ${hand('flatThumb', 171, 190, 176, true, true)}
      ${arms('112 146', '82 118', '135 135')}${hand('pair', 135, 135, 86)}`,
    handball: () => `${person(165)}${arms('119 145', '63 158', '79 99')}
      ${hand('ballGrip', 79, 99, -76, false, true)}
      <path d="M105 64v16" stroke="${palette.arrow}" stroke-width="3.4" stroke-linecap="round"/>
      ${arrow('M105 72h36', [[141,72,0]])}`,
    tennis: () => `${person(187)}${arms('141 146', '91 139', '61 96')}
      ${hand('grip', 61, 96, -136, true)}
      ${arrow('M57 108q40 43 112 66', [[169,174,19]])}`,
    'table-tennis': () => `${person(204, 'left')}
      ${arms('246 143', '229 191', '131 179')}${hand('flat', 131, 179, 181, false)}
      ${arms('160 145', '143 169', '124 156')}${hand('flat', 124, 156, -118)}
      ${stationary(144, 179)}
      <path d="M107 150v12" stroke="${palette.arrow}" stroke-width="3.4" stroke-linecap="round"/>
      ${arrow('M107 156H70', [[70,156,180]])}`,
    weightlifting: () => `${person()}${arms('108 145', '65 186', '61 115')}${arms('192 145', '235 186', '239 115')}
      ${hand('fist', 61, 115, -90)}${hand('fist', 239, 115, -90, true)}
      ${arrow('M86 117V63m128 54V63', [[86,63,-90],[214,63,-90]])}`,
    whistle: () => `${person(142, 'right')}${arms('101 148', '153 206', '166 131')}
      ${hand('grip', 166, 131, -63)}`,
    book: () => `${person(165)}${arms('122 145', '79 151', '98 104')}
      ${hand('bookCurve', 98, 104, -8)}`,
    notebook: () => `${person()}${arms('104 145', '102 205', '142 179')}${arms('196 145', '198 205', '158 179')}
      ${hand('cupped', 142, 179, 202, true, true)}${hand('cupped', 158, 179, -22, false, true)}`,
    ruler: () => `${person(203, 'left')}
      ${arms('243 143', '226 202', '135 181')}${hand('point', 135, 181, 180, true)}
      ${arms('161 145', '130 116', '101 126')}${hand('point', 101, 126, 105)}
      ${stationary(128, 182)}${arrow('M94 159h50', [[144,159,0]])}`,
    'school-bag': () => `${person()}${arms('106 143', '76 181', '93 149')}${arms('194 143', '224 181', '207 149')}
      ${hand('strapGrip', 93, 149, -30)}${hand('strapGrip', 207, 149, 210, true)}
      ${arrow('M99 133q-24 10-25 46m127-46q24 10 25 46', [[74,179,94],[226,179,86]])}
      <path d="M99 133h2m98 0h2" stroke="${palette.arrow}" stroke-width="6" stroke-linecap="round"/>`,
    library: () => `${person()}${arms('107 145', '84 183', '99 155')}${arms('193 145', '216 177', '205 146')}
      ${hand('flat', 99, 155, -92)}${hand('flatThumb', 205, 146, -88, true, true)}
      ${stationary(209, 118)}${arrow('M195 151l-10 6-10-9-10 8-10-8-10 8-10-8-10 6-10-6', [[115,148,205]])}
      <path d="M195 145v12" stroke="${palette.arrow}" stroke-width="3.4" stroke-linecap="round"/>`,
    face: () => `${person(161)}${arms('112 145', '77 143', '95 86')}
      ${hand('point', 95, 86, -36)}${arrow('M159 43a34 37 0 1 1-28 17', [[131,60,-53]])}`,
    lungs: () => `${person()}${arms('106 145', '73 188', '96 170')}${arms('194 145', '227 188', '204 170')}
      ${hand('spread', 96, 170, 5, true)}${hand('spread', 204, 170, 175)}`,
    heart: () => `${person()}${arms('104 145', '84 193', '147 157')}
      ${hand('cupped', 147, 157, -20, true)}`,
    muscle: () => `${person(132)}${arms('176 146', '251 205', '249 94')}
      ${hand('fist', 249, 94, -96, true)}${arms('88 145', '83 203', '168 178')}
      ${hand('flatThumb', 168, 178, -37, true)}`,
    fever: () => `${person(167)}${arms('120 144', '65 105', '117 68')}
      ${hand('flatThumb', 117, 68, -11, false, true)}`,
    cat: () => `${person(172)}${arms('124 145', '80 166', '95 123')}
      ${hand('ring', 95, 123, -61, false, true)}
      ${arrow('M159 105h-41', [[118,105,180]])}`,
    dog: () => `${person(179, 'left')}${arms('135 145', '70 193', '94 119')}
      ${hand('outerFingers', 94, 119, -91, true, true)}`,
    fish: () => `${person(183, 'left')}${arms('141 144', '102 167', '105 152')}
      ${arms('221 148', '216 194', '157 173')}${hand('flat', 157, 173, 197, true)}
      ${hand('flatThumb', 105, 152, 183, false, true)}
      ${arrow('M130 115q-10-9-20 0t-20 0-20 0', [[70,115,185]])}`,
    bird: () => `${person(166, 'left')}${arms('124 145', '83 169', '109 136')}
      ${hand('beak', 109, 136, -95, true)}`,
    turtle: () => `${person()}${arms('195 146', '213 168', '151 149')}${arms('105 145', '82 164', '147 155')}
      <path d="M151 154q-13 2-18 11l-6 11-9 3q-5 3-2 7 2 4 8 1l10-3q5 11 16 14l14-14-4-28z" fill="${palette.skin}" stroke="${palette.outline}" stroke-width="2.6" stroke-linejoin="round"/>
      ${hand('flatThumb', 147, 155, 87, true)}`,
    camel: () => `${person(194, 'left')}
      ${arms('230 151', '209 232', '125 186')}${hand('flat', 125, 186, -102, true)}
      ${arms('195 142', '168 164', '109 162')}${arms('109 162', '102 143', '91 97')}
      ${hand('flat', 91, 97, 193, true, true)}
      ${arrow('M43 64h67', [[43,64,180],[110,64,0]])}
      <path d="M76 58v12" stroke="${palette.arrow}" stroke-width="3.4" stroke-linecap="round"/>`,
    duck: () => `${person(166, 'left')}${arms('118 146', '77 166', '122 135')}
      <path d="M114 139q-4-8-4-15l-5-9-5 1q-5 0-5-4 0-3 6-6l5-1q-16-5-29-15-4-4 0-7 2-2 6 0l31 11q14 3 15 13 2 6-2 14l2 13z" fill="${palette.skin}" stroke="${palette.outline}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M106 105q8 1 12 5m-13 5q4 0 7-3" fill="none" stroke="${palette.crease}" stroke-width="1.5" stroke-linecap="round"/>
      ${arrow('M74 95l12 24', [[74,95,-117],[86,119,63]], true)}`,
    worried: () => `${person()}${arms('106 146', '76 181', '100 151')}${arms('194 145', '231 205', '203 185')}
      ${hand('cupped', 100, 151, -14, true)}${hand('cupped', 203, 185, 194, false)}
      ${arrow('M124 189v-24m50-30v29', [[124,164,-90],[174,165,90]], true)}
      <path d="M117 161h14m36 7h14" stroke="${palette.arrow}" stroke-width="2.6" stroke-linecap="round"/>`,
    confused: () => `${person()}${arms('105 144', '64 137', '79 90')}${arms('195 145', '240 150', '210 112')}
      ${hand('spread', 79, 90, -53, true)}${hand('flatThumb', 210, 112, -98, true)}
      ${arrow('M73 46l33-8m112 62 25 21', [[73,46,166],[106,38,-14],[218,100,-140],[243,121,40]], true)}`,
    crying: () => `${person(155, 'front', 'sad')}${arms('108 148', '96 183', '125 138')}
      ${hand('hook', 125, 138, -56, true)}
      ${arrow('M151 80v36', [[151,80,-90],[151,116,90]], true)}`,
  };

  const entries = [
    ['happy', 'feelings', 'سعيد', 'Happy', 95, 'قرّب يديك المفتوحتين من صدرك وباعِد بين أصابعك. حرّك اليدين إلى الجانبين كما في السهمين.', 'Hold both open hands near your chest with the fingers spread. Move your hands out to the sides as shown.'],
    ['sad', 'feelings', 'حزين', 'Sad', 95, 'قرّب سبابة اليد اليمنى من جانب أنفك. حرّكها قليلًا إلى أسفل وبعيدًا عن الأنف حتى الخطّ القصير.', 'Bring your right index finger beside your nose. Move it a little down and away, as far as the short line.'],
    ['afraid', 'feelings', 'خائف', 'Afraid', 95, 'ثبّت يدك اليسرى عند علامة ⊗، وراحتها إلى أعلى. وجّه السبابة والوسطى اليمنيين إلى الكف، وحرّكهما قليلًا ذهابًا وإيابًا.', 'Keep your left hand still at the ⊗ mark, palm up. Point your right index and middle fingers down towards it and move them a little back and forth.'],
    ['tired', 'feelings', 'تعبان', 'Tired', 98, 'ضع ساعدك الأيسر أمامك. اجعل يدك اليمنى فوقه على شكل قبضة خفيفة، واتبع السهم المتموّج نحو جسمك.', 'Hold your left forearm across your body. Place your loosely closed right hand above it. Follow the wavy arrow towards your body.'],
    ['hear', 'actions', 'يسمع', 'Hear', 219, 'قرّب يدك اليمنى المفتوحة والمقوّسة قليلًا من أذنك اليمنى. دع الأصابع تشير لأعلى.', 'Cup your open right hand beside your right ear, with the fingers pointing up.'],
    ['wake', 'actions', 'يستيقظ', 'Wake up', 219, 'اجعل السبّابة والإبهام في يدك اليمنى على شكل قوس صغير عند الزاوية الخارجية للعين. حرّك اليد قليلًا إلى أعلى وأسفل وفق السهم ذي الرأسين، ولاحظ الخطّ القصير في وسطه.', 'Make a small C with your right thumb and index finger beside the outer corner of your eye. Move your hand a little up and down along the two-headed arrow, and look for the short crossbar in the middle.'],
    ['open', 'actions', 'يفتح', 'Open', 220, 'ابدأ ويداك متقاربتان عند النقطتين، وراحتاهما نحو من أمامك. باعد بين يديك باتّباع السهمين المقوّسين.', 'Start with your hands close together at the two dots, palms facing forward. Follow the curved arrows to move your hands apart.'],
    ['close', 'actions', 'يغلق', 'Close', 220, 'ضع يديك أفقيّتين أمام الصدر بحيث تتلاقى أطراف الأصابع في الوسط، ويظهر ظهر اليدين.', 'Hold your hands horizontally in front of your chest. Bring the fingertips together at the middle, with the backs of your hands showing.'],
    ['help', 'actions', 'يساعد', 'Help', 222, 'افتح يدك اليسرى وراحتها إلى أعلى. ضع اليمنى فوقها وراحتها إلى أسفل. ابدأ عند الخطّ القصير وحرّكهما معًا إلى الأمام باتّجاه السهم.', 'Hold your left hand open, palm up. Place the right hand on top, palm down. Start at the short line and move both hands forward along the arrow.'],
    ['silent', 'actions', 'يسكت', 'Be quiet', 219, 'ارفع سبابة اليد اليمنى عموديًّا أمام شفتيك مع ثني باقي الأصابع.', 'Hold your right index finger upright in front of your lips. Curl the other fingers.'],
    ['think', 'actions', 'يفكّر', 'Think', 222, 'قرّب سبابة اليد اليمنى من جانب رأسك. حرّكها في دائرة صغيرة باتجاه السهم.', 'Bring your right index finger beside your temple. Move it in a small circle in the arrow’s direction.'],
    ['bathe', 'actions', 'يستحمّ', 'Bathe', 224, 'ضع راحة يدك اليمنى فوق رأسك وراحة يدك اليسرى على صدرك. حرّك كلّ يد في دائرة باتّجاه سهمها في الرسم.', 'Place your right palm on top of your head and your left palm on your chest. Move each hand in a circle in the direction of its arrow.'],
    ['football', 'play', 'كرة القدم', 'Football', 151, 'ثبّت يدك اليسرى مفتوحة وأفقية عند علامة ⊗. حرّك يدك اليمنى المنحنية من النقطة في اتجاه السهم المقوّس، أسفل اليسرى.', 'Keep your left hand open and flat at the ⊗ mark. Move your bent right hand from the dot along the curved arrow beneath the left hand.'],
    ['basketball', 'play', 'كرة السلة', 'Basketball', 151, 'اترك يدك اليسرى مفتوحة قرب الخصر وارفع اليمنى فوق رأسك. اثنِ رسغ اليمنى واتبع القوس القصير نحو الأمام.', 'Keep your left hand open near your waist. Raise your right hand above your head, bend the wrist, and follow the short forward arc.'],
    ['sports-field', 'play', 'ملعب', 'Sports field', 153, 'ارفع مرفقيك إلى الجانبين. وجّه اليدين إلى أسفل واجعل السبابتين تشير كلّ منهما إلى الأرض.', 'Hold your elbows out at the sides. Bend both wrists so the index fingers point down.'],
    ['smell', 'actions', 'يشمّ', 'Smell', 220, 'ارفع سبابة يدك اليمنى حتى تصبح قرب أسفل الأنف، واثنِ باقي الأصابع.', 'Raise your right index finger just under your nose. Curl the other fingers.'],
    ['like', 'actions', 'يحبّ', 'Like', 221, 'ضع يديك فوق بعضهما على الجهة اليسرى من صدرك. ضع اليمنى قرب الصدر واليسرى فوقها، كما في الرسم.', 'Lay your hands over each other on the left side of your chest, with the right hand nearest your chest and the left on top.'],
    ['call', 'actions', 'ينادي', 'Call out', 223, 'ارفع يدك اليمنى مفتوحة بجانب فمك. اجمع الأصابع الأربعة ووجّهها إلى أعلى، وراحة اليد إلى الأمام.', 'Raise your open right hand beside your mouth. Keep the four fingers together and pointing up, with the palm facing forward.'],
    ['stand', 'actions', 'يقف', 'Stand', 223, 'افتح كفّك اليسرى ووجّه راحتها إلى أعلى. ضع طرفَي السبابة والوسطى من يدك اليمنى على الكفّ، مثل قدمين تقفان عليها.', 'Hold your left palm open and facing up. Rest the tips of your right index and middle fingers on it like two feet standing.'],
    ['handball', 'play', 'كرة اليد', 'Handball', 151, 'ارفع يدك اليمنى بجانب وجهك وباعد بين أصابعك مع ثنيها قليلًا، كأنك تمسك كرة. حرّك اليد نحو يسارك باتجاه السهم الأفقي.', 'Raise your right hand beside your face with the fingers spread and slightly curved, as if holding a ball. Move it towards your left along the horizontal arrow.'],
    ['tennis', 'play', 'كرة التنس', 'Tennis', 151, 'مدّ يدك اليمنى إلى جانبك واثنِ أصابعها كما لو كنت تمسك مقبضًا. حرّكها بقوس إلى أسفل وأمام جسمك، كما في الرسم.', 'Reach out to the side with your right hand and curl your fingers as if holding a handle. Follow the curved arrow down and across in front of you.'],
    ['table-tennis', 'play', 'تنس الطاولة', 'Table tennis', 152, 'ثبّت اليسرى أفقيةً أمامك عند علامة ⊗. اجعل يدك اليمنى مفتوحة على حافتها فوق اليسرى، وحرّكها إلى الأمام باتجاه السهم.', 'Keep your left hand flat in front of you at the ⊗ mark. Hold your open right hand on its edge above the left, then move it forwards along the arrow.'],
    ['weightlifting', 'play', 'رفع الأثقال', 'Weightlifting', 152, 'اقبض يديك واثنِ مرفقيك عند الجانبين. ارفع القبضتين معًا إلى أعلى كما يبيّن السهمان.', 'Make two fists and bend your elbows out to the sides. Lift both fists together as the arrows show.'],
    ['whistle', 'play', 'صفّارة', 'Whistle', 154, 'قرّب إبهام يدك اليمنى وسبّابتها من شفتيك كأنك تمسك صفّارة صغيرة، مع ثني باقي الأصابع.', 'Hold your right thumb and index finger near your lips as if holding a small whistle. Curl the other fingers.'],
    ['book', 'school', 'كتاب', 'Book', 77, 'قوّس يدك اليمنى بجانب فمك، مع ترك فراغ بين الإبهام والأصابع المتقاربة، كما في الرسم.', 'Curve your right hand beside your mouth, leaving a gap between your thumb and the fingers held together, as shown.'],
    ['notebook', 'school', 'كرّاسة', 'Notebook', 77, 'افتح راحتي اليدين إلى أعلى أمامك. قرّب حافّتَي اليدين عند الوسط، مثل كرّاسة مفتوحة.', 'Hold both palms open and facing up. Bring the edges of your hands together in the middle, like an open notebook.'],
    ['ruler', 'school', 'مسطرة', 'Ruler', 77, 'ثبّت يدك اليسرى عند علامة ⊗، وسبّابتها ممدودة إلى الأمام. وجّه سبّابة اليمنى إلى أسفل فوقها، واتبع السهم نحو جسمك.', 'Hold your left hand still at the ⊗ mark, with its index finger pointing forward. Point your right index finger down above it and follow the arrow back towards your body.'],
    ['school-bag', 'school', 'حقيبة مدرسية', 'School bag', 78, 'اثنِ أصابع اليدين قرب الكتفين كأنك تمسك حزامَي الحقيبة. حرّك اليدين من نقطتَي البداية إلى أسفل على القوسين.', 'Curl your fingers near your shoulders as if holding two bag straps. Move both hands from the starting dots down along the curved arrows.'],
    ['library', 'school', 'مكتبة', 'Library', 78, 'ارفع اليدين أمامك والأصابع إلى أعلى، وثبّت اليسرى عند علامة ⊗. حرّك اليمنى بعيدًا عنها في اتجاه السهم المتعرّج.', 'Hold both hands upright with the fingers pointing up. Keep your left hand still at the ⊗ mark, and move your right hand away along the zigzag arrow.'],
    ['face', 'health', 'وجه', 'Face', 104, 'قرّب سبّابتك اليمنى من أعلى وجهك. اتبع السهم حول وجهك حتى يعود إلى جانب الجبهة.', 'Bring your right index finger near the top of your face. Follow the arrow around your face until it returns to the side of your forehead.'],
    ['lungs', 'health', 'رئتان', 'Lungs', 104, 'ضع يديك على جانبَي صدرك. باعد بين الأصابع ووجّه أطرافها نحو وسط الصدر.', 'Place one hand on each side of your chest. Spread the fingers and point them towards the middle of your chest.'],
    ['heart', 'health', 'قلب', 'Heart', 105, 'ضع يدك اليمنى على الجهة اليسرى من صدرك، مع ثني أصابعك قليلًا كما في الرسم.', 'Place your right hand on the left side of your chest, with the fingers slightly curved as shown.'],
    ['muscle', 'health', 'عضلة', 'Muscle', 106, 'اثنِ مرفقك الأيسر وارفع قبضتك اليسرى. ضع راحة يدك اليمنى على الجزء العلوي من ذراعك اليسرى.', 'Bend your left elbow and raise your left fist. Place your right palm against your left upper arm.'],
    ['fever', 'health', 'حمّى', 'Fever', 110, 'ضع يدك اليمنى مفتوحة أمام جبهتك. وجّه راحة اليد نحو من أمامك وأبقِ الأصابع متقاربة.', 'Hold your open right hand across your forehead. Face the palm towards your partner and keep the fingers together.'],
    ['cat', 'animals', 'قطّة', 'Cat', 131, 'المس طرف السبّابة بطرف الإبهام في يدك اليمنى لتصنع حلقة قرب فمك. فرّق بين الأصابع الباقية، وحرّك يدك إلى يمينك كما يبيّن السهم.', 'Touch your right index fingertip to your thumb to make a ring beside your mouth. Spread the other fingers and move the hand to your right along the arrow.'],
    ['dog', 'animals', 'كلب', 'Dog', 136, 'ارفع سبّابة يدك اليمنى وخنصرها بجانب وجهك. اثنِ الوسطى والبنصر تحت الإبهام كما في الرسم.', 'Raise the index and little fingers of your right hand beside your face. Fold your middle and ring fingers under your thumb as shown.'],
    ['fish', 'animals', 'سمك', 'Fish', 135, 'ضع يديك أمام صدرك بحيث تكون اليمنى أمام اليسرى والأصابع متقاربة. حرّك اليمنى إلى الأمام بحركة متموّجة كما يبيّن السهم.', 'Hold your hands in front of your chest with the right hand ahead of the left, fingers together. Move your right hand forward along the wavy arrow.'],
    ['bird', 'animals', 'عصفور', 'Bird', 136, 'قرّب يدك اليمنى من فمك. وجّه السبّابة والإبهام إلى أعلى وأمامك مثل منقار صغير.', 'Bring your right hand near your mouth. Point your index finger and thumb forwards and up like a small beak.'],
    ['turtle', 'animals', 'سلحفاة', 'Turtle', 136, 'ضع اليمنى فوق اليسرى أمامك والراحتان إلى أسفل. اجعل الأصابع متقاربة والإبهامين بارزين على الجانبين كما في الرسم.', 'Place your right hand on top of your left in front of you, with both palms down. Keep the fingers together and let the thumbs stick out at the sides as shown.'],
    ['worried', 'feelings', 'قلق', 'Worried', 94, 'قرّب يديك من صدرك وأصابعك منحنية قليلًا. حرّك اليمنى إلى أعلى واليسرى إلى أسفل وفق السهمين المتقطّعين. لاحظ الخطّ القصير عند رأس كلّ سهم.', 'Hold your hands near your chest with the fingers slightly curved. Move your right hand up and your left hand down, following the two dashed arrows. Look for the short line at each arrowhead.'],
    ['confused', 'feelings', 'مرتبك', 'Confused', 94, 'افتح أصابع يديك، وقرّب اليسرى من جانب رأسك وارفع اليمنى قرب الجبهة. حرّك كلّ يد ذهابًا وإيابًا بحسب سهمها المتقطّع.', 'Open your fingers, bringing your left hand beside your head and raising your right near your forehead. Move each hand back and forth along its dashed arrow.'],
    ['crying', 'feelings', 'بكاء', 'Crying', 98, 'قرّب يدك اليمنى من وجهك مع ترك فراغ بين السبّابة والإبهام. حرّك اليد صعودًا ونزولًا باتجاه السهم المتقطّع.', 'Bring your right hand near your face with a gap between your index finger and thumb. Move the hand up and down along the dashed arrow.'],
    ['break-apart', 'actions', 'يكسر', 'Break', 221, 'اقبض يديك أمامك. ابدأ عند النقطتين المتقاربتين، ثم باعد بين القبضتين باتّباع السهمين المقوّسين.', 'Make two fists in front of you. Start at the two dots close together, then move your fists apart along the curved arrows.'],
    ['eraser', 'school', 'ممحاة', 'Eraser', 77, 'افتح راحة يدك اليسرى أمامك. ضع سبّابة اليمنى على راحة اليسرى، ثم اتّبع السهم المتقطّع ذهابًا وإيابًا.', 'Hold your left palm open in front of you. Place your right index finger on the left palm and follow the dashed arrow back and forth.'],
    ['school-question', 'school', 'سؤال', 'Question', 80, 'ارفع سبّابة اليمنى أمامك واثنِ بقية الأصابع. حرّك اليد كما يوضّح رمز القاموس على شكل علامة استفهام.', 'Raise your right index finger in front of you and curl the other fingers. Move your hand in the shape of a question mark, as shown by the dictionary symbol.'],
    ['headache', 'health', 'صداع', 'Headache', 110, 'في اللقطة الأولى، وجّه سبّابة اليمنى إلى صدغك الأيمن. في اللقطة الثانية، افتح اليد بجانب الوجه والأصابع متباعدة وراحة اليد للأمام. اتّبع السهم المتقطّع إلى أعلى وأسفل.', 'In panel 1, point your right index finger at your right temple. In panel 2, open the hand beside your face, fingers apart and palm forwards. Follow the dashed arrow up and down.'],
    ['camel', 'animals', 'جمل', 'Camel', 135, 'ضع يدك اليسرى تحت مرفق اليمنى. ارفع اليمنى أمام وجهك وأصابعها متقاربة وتشير إلى الأمام. حرّك اليمنى إلى الأمام والخلف على امتداد السهم المستقيم.', 'Place your left hand under your right elbow. Raise your right hand in front of your face, fingers together and pointing forwards. Move the right hand forwards and back along the straight arrow.'],
    ['duck', 'animals', 'بطّة', 'Duck', 135, 'قرّب يدك اليمنى من فمك، واجعل السبّابة والإبهام أمامك مثل منقار. افتح وأغلق الفراغ بينهما باتّباع السهم المتقطّع.', 'Bring your right hand to your mouth, with your index finger and thumb pointing forwards like a bill. Open and close the gap between them, following the dashed arrow.'],
    ['board-eraser', 'school', 'ممحاة سبّورة', 'Board eraser', 78,
      'ارفع يدك اليمنى بجانب وجهك واثنِ أصابعها في قبضة خفيفة. حرّك اليد يمينًا ويسارًا عدّة مرّات، كما يوضّح السهم المتقطّع ذو الرأسين.',
      'Raise your right hand beside your face and curl the fingers into a loose fist. Move it side to side repeatedly, following the dashed double-headed arrow.'],
    ['tall', 'descriptions', 'طويل', 'Tall', 93,
      'اجمع أصابع يدك اليمنى ووجّهها إلى أعلى بجانب وجهك. ارفع اليد على امتداد السهم المستقيم.',
      'Hold the fingers of your right hand together and point them up beside your face. Raise the hand along the straight arrow.'],
    ['short', 'descriptions', 'قصير', 'Short', 93,
      'ارفع يدك اليمنى أمام الجهة اليمنى من صدرك. اجمع أصابعك واثنِها قليلًا إلى الأمام كما في الرسم.',
      'Hold your right hand in front of the right side of your chest. Keep your fingers together and bend them slightly forwards as shown.'],
  ];

  const items = entries.map(([id, topic, ar, en, page, descriptionAr, descriptionEn]) => ({
    id, group: 'daily', topic, ar, en, page, describe: [descriptionAr, descriptionEn],
  }));

  function render(id) {
    if (!Object.hasOwn(drawings, id)) return '';
    return `<svg class="sign-kids-daily-art" viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="296" height="216" rx="24" fill="#f4effd" stroke="#d3c9e5" stroke-width="2"/>
      <circle cx="43" cy="40" r="14" fill="#ffd987"/><circle cx="256" cy="56" r="8" fill="#84c3bb"/><circle cx="264" cy="180" r="17" fill="#ffdbce"/>
      <path d="M24 156h22m-11-11v22m210-67h20m-10-10v20" fill="none" stroke="#c8b5e5" stroke-width="3" stroke-linecap="round"/>
      ${drawings[id]()}
    </svg>`;
  }

  return { items, render };
})();
