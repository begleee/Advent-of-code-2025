const fs = require('fs');
fs.readFile('day_1.txt', 'utf8', (err, data) => {
	const INPUT = data.split('\n');

  //task1
	let rotation = 0;
	let pos = 50;
	INPUT.forEach(i => {
		let current = parseInt(i.substring(1));
		i[0] == 'L' ? pos = (pos - current) % 100 : pos = (pos + current) % 100;
    pos == 0 && rotation++;
	})

  //task 2
  let passes = 0;
  pos = 50;
  INPUT.forEach(i => {
		let current = parseInt(i.substring(1));
    for(let j = 0; j < current; j++) {
      i[0] == 'R' ? pos++ : pos--;
      pos %= 100;
      pos == 0 && passes++;
    }
	})

  console.log(rotation);
  console.log(passes);
})
