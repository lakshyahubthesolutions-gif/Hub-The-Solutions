"use client";

// Indian states and cities for the contact forms.
//
// The forms used to import the whole "country-state-city" package, which puts
// every city in the world (about 8.6 MB of JavaScript) into the page. These
// two files hold only India:
//
//   indiaStates.json   36 states, about 2 KB — part of the page
//   indiaCities.json   4,242 cities, about 50 KB — downloaded only when needed
//
// Both were generated from that package (State.getStatesOfCountry("IN") and
// City.getCitiesOfState("IN", code)), so the names and codes are unchanged.

import { useEffect, useState } from "react";
import states from "./indiaStates.json";

// [{ isoCode: "MH", name: "Maharashtra" }, ...]
export const indiaStates = states;

let citiesByState = null; // { MH: ["Mumbai", ...], ... } once downloaded
let request = null;

// Starts the download (once). Call it early — e.g. when the State field gets
// focus — so the cities are ready by the time a state is chosen.
export function loadIndiaCities() {
  if (!request) {
    request = import("./indiaCities.json").then((file) => {
      citiesByState = file.default;
      return citiesByState;
    });
  }
  return request;
}

// City names for a state code ("MH"). Returns [] until they have loaded.
export function useIndiaCities(stateCode) {
  const [, refresh] = useState(0);

  useEffect(() => {
    if (!stateCode || citiesByState) return;
    let active = true;
    loadIndiaCities().then(() => {
      if (active) refresh((n) => n + 1);
    });
    return () => {
      active = false;
    };
  }, [stateCode]);

  return (stateCode && citiesByState?.[stateCode]) || [];
}
