function maxsubstring(s) {
  const lastSeen = new Map(); 
  let left = 0;
  let max = 0;

  for (let right = 0; right < s.length; right++) {
    const current = s[right];

    if (lastSeen.has(current) && lastSeen.get(current) >= left) {
      left = lastSeen.get(current) + 1;
    }

    lastSeen.set(current, right);
    max = Math.max(max, right - left + 1);
  }

  return max;
}

console.log(maxsubstring("abcd"))

