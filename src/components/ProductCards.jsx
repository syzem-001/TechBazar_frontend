import React, { useState } from "react";
import { useEffect } from "react";
import { getProducts} from "../api";
import { useContext } from "react";
import { CategContext } from "../context/CategoriesContext";

export const ProductCards = ({ data }) => {
    const {categories, conditions} = useContext(CategContext)

  return (
    <div className="card bg-sky-300 w-96 shadow-sm text-sky-950">
      <figure className="px-10 pt-10">
        <img src={data.images.url} className="rounded-xl" />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">{data.title}</h2>
        <div className="flex flex-row justify-between items-center gap-4">
            <p>{categories.find((obj) => obj.id == data.categoria).name}</p>
            <p>{conditions.find((obj) => obj.id == data.conditions).type}</p>
        </div>
        <p className="p-2">{data.desc}</p>
      </div>
    </div>
  );
};
