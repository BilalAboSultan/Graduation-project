



const api = axios.create({
  baseURL: 'http://localhost:5000/api', // المسار الأساسي للـ API
});

// دالة لتسجيل الدخول
const login = async (username, password) => {
  return await api.post('/login', { username, password });
};



// دالة لإدارة الأعضاء
const getMembers = async () => {
  return await api.get('/members');
};


const addMember = async (memberData) => {
  return await api.post('/members', memberData);
};

const updateMember = async (memberId, updatedData) => {
  return await api.put(`/members/${memberId}`, updatedData);
};

const deleteMember = async (memberId) => {
  return await api.delete(`/members/${memberId}`);
};





// دالة لإدارة الكتب
const getBooks = async () => {
  return await api.get('/books');
};

const addBook = async (bookData) => {
  return await api.post('/books', bookData);
};

const updateBook = async (bookId, updatedData) => {
  return await api.put(`/books/${bookId}`, updatedData);
};

const deleteBook = async (bookId) => {
  return await api.delete(`/books/${bookId}`);
};

const getBookByISBN = async (isbn) => {
  return await api.get(`/books/${isbn}`);
};


// دالة لإدارة المؤلفين
const getAuthors = async () => {
  return await api.get('/authors');
};

const addAuthor = async (authorData) => {
  return await api.post('/authors', authorData);
};

const updateAuthor = async (authorId, updatedData) => {
  return await api.put(`/authors/${authorId}`, updatedData);
};

const deleteAuthor = async (authorId) => {
  return await api.delete(`/authors/${authorId}`);
};

// دالة لإدارة الفئات
const getCategories = async () => {
  return await api.get('/categories');
};

const addCategory = async (categoryData) => {
  return await api.post('/categories', categoryData);
};

const updateCategory = async (categoryId, updatedData) => {
  return await api.put(`/categories/${categoryId}`, updatedData);
};

const deleteCategory = async (categoryId) => {
  return await api.delete(`/categories/${categoryId}`);
};

// دالة لإدارة الناشرين
const getPublishers = async () => {
  return await api.get('/publishers');
};

const addPublisher = async (publisherData) => {
  console.log("بيانات الناشر المراد إضافتها:", publisherData);
  return await api.post('/publishers', publisherData);
};

const updatePublisher = async (publisherId, updatedData) => {
  return await api.put(`/publishers/${publisherId}`, updatedData);
};

const deletePublisher = async (publisherId) => {
  return await api.delete(`/publishers/${publisherId}`);
};

// دالة لإدارة الرفوف
const getShelves = async () => {
  return await api.get('/shelves');
};

const addShelf = async (shelfData) => {
  return await api.post('/shelves', shelfData);
};

const updateShelf = async (shelfId, updatedData) => {
  return await api.put(`/shelves/${shelfId}`, updatedData);
};

const deleteShelf = async (shelfId) => {
  return await api.delete(`/shelves/${shelfId}`);
};


// دالة لإدارة الاستعارات
const getBorrowings = async () => {
  return await api.get('/borrowings');
};

const addBorrowing = async (borrowingData) => {
  return await api.post('/borrowings', borrowingData);
};

const updateBorrowing = async (borrowingId, updatedData) => {
  return await api.put(`/borrowings/${borrowingId}`, updatedData);
};

const deleteBorrowing = async (borrowingId) => {
  return await api.delete(`/borrowings/${borrowingId}`);
};

