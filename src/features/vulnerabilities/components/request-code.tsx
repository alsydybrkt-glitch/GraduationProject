import { Fragment } from "react";

const HIGHLIGHT_PATTERN = /(OR '1'='1|<script>alert\(1\)<\/script>)/;

const HTTP_METHOD_PATTERN = /^(GET|POST|PUT|PATCH|DELETE) /;

interface RequestCodeProps {
  request: string;
}

function HighlightedLine({ line }: { line: string }) {
  const parts = line.split(HIGHLIGHT_PATTERN);

  return (
    <>
      {parts.map((part, index) =>
        HIGHLIGHT_PATTERN.test(part) ? (
          <span key={index} className="text-danger-text">
            {part}
          </span>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function RequestCode({ request }: RequestCodeProps) {
  const lines = request.split("\n");

  return (
    <>
      {lines.map((line, index) => (
        <Fragment key={index}>
          {index > 0 && "\n"}

          {index === 0 && HTTP_METHOD_PATTERN.test(line) ? <span className="text-info-text">{line}</span> : <HighlightedLine line={line} />}
        </Fragment>
      ))}
    </>
  );
}
