const fs = require('fs');

function repPattern(s, mid) {
  for (let l = 1; l <= mid; l++) {
        if (s.length % l !== 0) continue;

        const piece = s.slice(0, l);
        const repeated = piece.repeat(s.length / l);

        if (repeated === s) {
            return true;
        }
    }
}

fs.readFile('day_2.txt', 'utf8', (err, data) => {
  const INPUT = data.split(',');
  // const INPUT = "11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124".split(',');
  let res1 = 0;
  let res2 = 0;
  INPUT.forEach(i => {
    let item = i.split('-');
    let start = item[0], end = item[1];
    for(let j = Number(start); j < Number(end) + 1; j++) {
      let s = j + "";
      let mid = Math.floor(s.length / 2)
      if(s.length%2 == 0 && s.slice(0, mid) == s.slice(mid)) res1 += j;
      if(repPattern(s, mid)) res2 += j;
    }
  })
  console.log(res1)
  console.log(res2);
})