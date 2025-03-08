import React from "react";

const inputStyles = "w-full outline-none rounded bg-neutral-50 p-2";

export default function InputWithLabel({
  inputProps,
  textAreaProps,
  label = "",
  useTextArea = false,
}: {
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  textAreaProps?: React.TextareaHTMLAttributes<HTMLTextAreaElement>;
  label: string;
  useTextArea?: boolean;
}) {
  return (
    <div className={`${inputStyles} grid gap-1`}>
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
