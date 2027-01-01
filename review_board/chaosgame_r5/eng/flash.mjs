// The flash count has its own folder now: review_board/flashing/. This only runs the planted cases, in the browser.
process.argv[2]='plants';process.env.COPY='app_cg5';await import('../../flashing/old.mjs');
