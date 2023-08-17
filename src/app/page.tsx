'use client';

import {List, ClientButton, ClientButtonList, ValidatorButton} from './components';
import {useState} from "react";

export default function Home() {

    return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1>Docker factory 🚢🏭</h1>
      <div className="flex flex-row gap-4 grow">
        <div>Put selectors here</div>
        <div>
          <pre>
            <code>Put generated code here</code>
          </pre>
            <div>
              <ClientButtonList clientsList={["Geth", "Erigon", "Besu"]} />
              <ClientButtonList clientsList={["Prysm", "Lighthouse", "Teku"]} />
              <ValidatorButton />
            </div>
        </div>
      </div>
    </main>
  );
}
