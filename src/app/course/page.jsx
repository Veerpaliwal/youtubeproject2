

import React from "react";
import Image from "next/image"; 
import veer1 from "@/images/veer1.png"; 

export default function Coursepage() {
  return (
    <main>
      <h1>Course page</h1>
      <Image
        src={veer1}
        alt="Veer Image"
        width={100}
        height={100}
      />
    </main>
  );
}
