import React from "react";

const inputStyles = "outline-none rounded bg-neutral-100 p-2";

export default function InputWithLabel({
  inputProps,
  textAreaProps,
  containerProps,
  label = "",
  useTextArea = false,
}: {
  containerProps?: React.HTMLAttributes<HTMLDivElement>;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  textAreaProps?: React.TextareaHTMLAttributes<HTMLTextAreaElement>;
  label: string;
  useTextArea?: boolean;
}) {
  return (
    <div
      {...containerProps}
      className={` ${inputStyles}  grid gap-1 ${containerProps?.className} `}
    >
      <label className="text-neutral-400 text-xs">{label}</label>
      {useTextArea ? (
        <textarea
          {...textAreaProps}
          className={`outline-none text-sm font-semibold resize-none ${textAreaProps?.className}`}
        />
      ) : (
        <input
          {...inputProps}
          className={`outline-none text-sm font-semibold ${inputProps?.className}`}
          // value={updatedUserData.name}
          // placeholder={""}
          // spellCheck={false}
          // name={"name"}
          // onChange={handleChangeUserData}
        />
      )}
    </div>
  );
}
