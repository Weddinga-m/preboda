// The upload key travels in the shared link (?k=...), not in this file.
window.CFG={API:(new URLSearchParams(location.search).get('api'))||'https://wedding-photos-test.matthias-homan.workers.dev',
 KEY:(new URLSearchParams(location.search).get('k'))||''};
