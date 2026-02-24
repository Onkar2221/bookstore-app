import React, { useEffect, useState } from "react";
import bookBaseUrl from "../../axiosInstance";

const Home = () => {
  const [bookForm, setBookForm] = useState({
    BookName: "",
    BookTitle: "",
    Author: "",
    SellingPrice: "",
    PublishDate: "",
  });

  const handleAddButton = async () => {
    console.log("Click on Add button...!");

    if (
      !bookForm.BookName ||
      !bookForm.BookTitle ||
      !bookForm.Author ||
      !bookForm.SellingPrice ||
      !bookForm.PublishDate
    ) {
      alert("All fields are required...!");
    }

    try {
      const data = await bookBaseUrl.post("/addBook", bookForm);
      console.log(data);

      setBookForm({
        BookName: "",
        BookTitle: "",
        Author: "",
        SellingPrice: "",
        PublishDate: "",
      });
    } catch (error) {
      console.log("FULL ERROR:", error);
      console.log("RESPONSE:", error.response);
      console.log("DATA:", error.response?.data);
      console.log("MESSAGE:", error.message);
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;

    setBookForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  console.log(bookForm);

  //  Below code is fetched data

  const getAllBookList = async () => {
    try {
      const fetchedData = await bookBaseUrl.get("/bookList");
      console.log("BookList Data - ", fetchedData);
      // step 2 == Call API and store data
      // setBook(fetchedData); // store API Data   Axios returns full response object.
      setBook(fetchedData.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  // getAllBookList();
  // Now my book list i see in console, now dat is fetched on screen

  // step 1 == create storage of my component
  const [book, setBook] = useState([]);

  // step 3 = Run API when page loads.   This runs API one time when page loads.

  useEffect(() => {
    getAllBookList();
  }, []);

  
  return (
    <div className="w-full px-5 min-h-[calc(100vh-60px)]">
      <div className="w-full  grid  grid-cols-5  gap-3  my-4">
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Book Name</label>
          <input
            type="text"
            name="BookName"
            id=""
            placeholder="Book Name"
            className="w-full border border-gray-300 rounded-sm outline-none  h-8 px-2 "
            value={bookForm.BookName}
            onChange={handleChange}
          />
        </div>

        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Book Title</label>
          <input
            type="text"
            name="BookTitle"
            id=""
            placeholder="Book Title"
            className="w-full border border-gray-300 rounded-sm outline-none  h-8 px-2"
            onChange={handleChange}
            value={bookForm.BookTitle}
          />
        </div>

        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Author</label>
          <input
            type="text"
            name="Author"
            id=""
            placeholder="Author"
            className="w-full border border-gray-300 rounded-sm outline-none  h-8 px-2"
            onChange={handleChange}
            value={bookForm.Author}
          />
        </div>

        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Selling Price</label>
          <input
            type="text"
            name="SellingPrice"
            id=""
            placeholder="Selling Price"
            className="w-full border border-gray-300 rounded-sm outline-none  h-8 px-2"
            onChange={handleChange}
            value={bookForm.SellingPrice}
          />
        </div>

        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Publish Date</label>
          <input
            type="text"
            name="PublishDate"
            id=""
            placeholder="Publish Date"
            className="w-full border border-gray-300 rounded-sm outline-none  h-8 px-2"
            value={bookForm.PublishDate}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="w-full flex justify-end">
        <button
          className="bg-blue-700  text-white h-10 w-22 rounded-md cursor-pointer"
          onClick={handleAddButton}
        >
          Submit
        </button>
      </div>

      <div className="w-full mt-10">
        <div className="w-full">
          <table className="w-full bg-white divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr className="">
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium uppercase  text-gray-500">
                  Book Name
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium uppercase  text-gray-500">
                  Book Title
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium uppercase  text-gray-500">
                  Author
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium uppercase  text-gray-500">
                  Selling Price
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium uppercase  text-gray-500">
                  Publish Date
                </th>

                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium uppercase  text-gray-500">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="w-full bg-white divide-y divide-gray-200">
              {book.map((value, index) => (
                <tr>
                  <td className="px-6 py-3 whitespace-nowrap">
                    {value.BookName}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap">
                    {value.BookTitle}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap">
                    {value.Author}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap">
                    {value.SellingPrice}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap">
                    {value.PublishDate}
                  </td>

                  <td className="px-6 py-3 whitespace-nowrap">
                    <div className="flex gap-3">
                      <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded-md text-sm font-medium transition duration-200">
                        Edit
                      </button>

                      <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md text-sm font-medium transition duration-200">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Home;
