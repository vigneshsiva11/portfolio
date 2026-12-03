const openSource = {
  repo: "apache/arrow-rs",
  repoUrl: "https://github.com/apache/arrow-rs",
  area: "Parquet (Rust)",
  blurb:
    "Apache Arrow's Rust implementation. I contribute documentation, tests and fixes to the Parquet reader.",
  prsUrl:
    "https://github.com/apache/arrow-rs/pulls?q=is%3Apr+author%3Avigneshsiva11",
  prs: [
    {
      number: 9167,
      title: "docs(parquet): move async parquet example into ArrowReaderBuilder docs",
      status: "Merged",
      summary:
        "Moved the async Parquet reading example into the ArrowReaderBuilder docs as a doctest, replacing a duplicate standalone example so it is easier to find. Refined with maintainer feedback.",
      url: "https://github.com/apache/arrow-rs/pull/9167",
    },
    {
      number: 9361,
      title: "Add regression tests for Parquet large binary offset overflow",
      status: "Merged",
      summary:
        "Regression tests that cover very large binary values in the Parquet reader so the overflow bug stays fixed.",
      url: "https://github.com/apache/arrow-rs/pull/9361",
    },
    {
      number: 9362,
      title: "Detect offset overflow early when reading large Parquet binary values",
      summary:
        "The reader now detects the overflow before it happens and returns a controlled error instead of panicking, across the plain, dictionary and delta decoding paths.",
      url: "https://github.com/apache/arrow-rs/pull/9362",
    },
  ],
};

export default openSource;
