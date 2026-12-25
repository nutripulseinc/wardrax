GL={'W':(28.5,'M0 0H6L9.200 12.200L12.700 3.500H15.800L19.300 12.200L22.500 0H28.500L21.800 20H17L14.250 12.800L11.500 20H6.700Z'),
'A':(24,'M8.800 0H15.200L24 20H17.800L12 6.200L6.200 20H0Z M12 11.200L15.700 20H8.300Z'),
'R':(20.5,'M0 0H15L20 5V9.300L16.400 12.900L20.500 20H14.200L10.600 13.600H5.500V20H0Z M5.500 4.800V9H13L14.500 7.600V6.200L13 4.800Z'),
'D':(21,'M0 0H14L21 7V13L14 20H0Z M5.500 4.900V15.100H11.900L15.500 11.500V8.500L11.900 4.900Z')}
def _w():
    x=0;o=''
    for a,b in zip('WARDRA',['W','A','R','D','R','A']):
        w,d=GL[a]
        if a=='A': x-=.8 if o else 0
        o+=f'<path transform="translate({x:.1f} 0)" d="{d}"/>';x+=w+(1 if a in 'AW' else 2.4)
    return o,x-.6
_l,_x=_w()
WORD=f'''<svg class="word" viewBox="-6 -8 {_x+42:.0f} 35" role="img" aria-label="Wardrax"><g transform="skewX(-8)" stroke="none" fill-rule="evenodd"><mask id="bm" maskUnits="userSpaceOnUse" x="-20" y="-20" width="260" height="70"><rect x="-20" y="-20" width="260" height="70" fill="#fff"/><path transform="translate({_x+2:.1f} 0)" d="M33 -7.500L15 13L-6 26.500L9 10.300Z" fill="#000" stroke="#000" stroke-width="2.600"/></mask><g mask="url(#bm)"><g class="w1">{_l}</g><g transform="translate({_x+2:.1f} 0)"><path class="w1" d="M0 0H6.800L24.500 20H17.600Z"/></g></g><g transform="translate({_x+2:.1f} 0)"><path class="w2" d="M33 -7.500L15 13L-6 26.500L9 10.300Z"/></g></g></svg>'''
EMB='<path class="w1" d="M3 3L23 15L28.500 9.500L32 3L35.500 9.500L41 15L61 3L55 32L47 40L43 53L36.500 61L34.500 47L32 51L29.500 47L27.500 61L21 53L17 40L9 32Z M32 15L29 21V36L32 42L35 36V21Z M10.500 14L14 28L20 34L26.500 36.500V29L21 23Z M53.500 14L43 23L37.500 29V36.500L44 34L50 28Z"/><path class="w2" d="M13 19L21.500 27L26.500 32.500V36.500L19 32.500L15 27.500Z M51 19L42.500 27L37.500 32.500V36.500L45 32.500L49 27.500Z"/>'
EMBS=f'<svg class="emb" viewBox="0 0 64 64" aria-hidden="true" stroke="none" fill-rule="evenodd">{EMB}</svg>'
