import axios from "axios";
import { useContext, useState } from "react";
import Cookies from "universal-cookie";
import { User } from "../context/context";
import Form from "../form";

function form() {
  return (
    <>
      <Form button="update" type="update" />
    </>
  );
}

export default form;
