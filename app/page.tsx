"use client";

import ClientList from "./components/ClientList/ClientList";

export default function MainPage() {
  return (
    <>
      <button
        type="button"
        className="mb-10"
        onClick={() => {
          window.localStorage.clear();
          window.location.reload();
        }}
      >
        Сбросить localStorage
      </button>
      <ClientList />
    </>
  )
}