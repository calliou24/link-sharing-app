const SetupLinkScreen = () => {
  return (
    <section className="flex flex-col items-center justify-center gap-10 min-h-screen">
      <h1 className="text-center text-4xl font-bold">
        {" "}
        Lets set up your link 🍁
      </h1>
      <form
        className="flex flex-col gap-6 w-10/12 max-w-lg"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="text"
          placeholder="Link Title"
          className="rounded border border-neutral-200 p-2 w-full"
        />
        <input
          type="text"
          placeholder="Link URL"
          className="rounded border border-neutral-200 p-2 w-full"
        />
      </form>
    </section>
  );
};

export default SetupLinkScreen;
