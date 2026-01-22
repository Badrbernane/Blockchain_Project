import React, { useState } from "react";

const AddressText = ({ address, truncateLength = 13, style }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!address) return null;

  const shouldTruncate = address.length > truncateLength;
  const display = isExpanded || !shouldTruncate
    ? address
    : `${address.slice(0, truncateLength)}...`;

  return (
    <span
      onClick={() => setIsExpanded((prev) => !prev)}
      title={
        isExpanded
          ? "Cliquer pour reduire"
          : "Cliquer pour voir l'adresse complete"
      }
      style={{
        cursor: "pointer",
        textDecoration: "underline dotted",
        wordBreak: "break-all",
        ...style,
      }}
    >
      {display}
    </span>
  );
};

export default AddressText;
