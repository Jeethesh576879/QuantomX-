import React from "react";
import { useParams } from "react-router-dom";

function TokenDetails() {
  const { tokenId } = useParams();

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold">Token Details</h2>
      <p>Details for Token ID: {tokenId}</p>
    </div>
  );
}

export default TokenDetails;