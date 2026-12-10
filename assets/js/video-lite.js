/* Videos de YouTube que solo cargan al darles play (no ponen lenta la página). */
(function () {
  var css = '.yt-lite{position:relative;padding-bottom:56.25%;height:0;border-radius:12px;overflow:hidden;background:#0A2463;box-shadow:0 20px 60px rgba(0,0,0,.25)}' +
    '.yt-lite button{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;cursor:pointer;background:#0A2463}' +
    '.yt-lite img{width:100%;height:100%;object-fit:cover;display:block;opacity:.9}' +
    '.yt-lite .yt-play{position:absolute;left:50%;top:50%;width:72px;height:72px;margin:-36px 0 0 -36px;border-radius:50%;background:#C5A572;box-shadow:0 8px 25px rgba(0,0,0,.35)}' +
    '.yt-lite .yt-play:after{content:"";position:absolute;left:29px;top:22px;border-style:solid;border-width:14px 0 14px 22px;border-color:transparent transparent transparent #0A2463}' +
    '.yt-lite button:hover .yt-play{transform:scale(1.06)}' +
    '.yt-lite iframe{position:absolute;inset:0;width:100%;height:100%;border:0}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  document.querySelectorAll('.yt-lite').forEach(function (box) {
    var id = box.getAttribute('data-id'), title = box.getAttribute('data-title') || 'Video';
    box.innerHTML = '<button type="button" aria-label="Reproducir: ' + title + '"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg"><span class="yt-play"></span></button>';
    box.querySelector('button').addEventListener('click', function () {
      box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1" title="' + title + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
      if (typeof gtag === 'function') gtag('event', 'video_play', { video_id: id, video_title: title });
    });
  });
})();
