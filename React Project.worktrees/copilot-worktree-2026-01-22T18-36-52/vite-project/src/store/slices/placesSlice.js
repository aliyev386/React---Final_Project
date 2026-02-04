import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const loadRegisteredUsersFromStorage = () => {
    try {
        const storedUsers = localStorage.getItem('registeredUsers');
        return storedUsers ? JSON.parse(storedUsers) : [];
    } catch (error) {
        console.error('Error loading users from localStorage:', error);
        return [];
    }
}

const loadCurrentUserFromStorage = () => {
    try {
        const isLoggedIn = localStorage.getItem('isUserLoggedIn') === 'true';
        if (isLoggedIn) {
            const storedUser = localStorage.getItem('currentUser');
            return storedUser ? JSON.parse(storedUser) : null;
        }
        return null;
    } catch (error) {
        console.error('Error loading current user from localStorage:', error);
        return null;
    }
}

const loadReviewsFromStorage = () => {
    try {
        const stored = localStorage.getItem('reviews');
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Error loading reviews from localStorage:', error);
        return [];
    }
}

const getWishlistStorageKey = (userEmail) => `wishlist:${userEmail || 'guest'}`;

const loadWishlistFromStorage = (userEmail) => {
    try {
        const stored = localStorage.getItem(getWishlistStorageKey(userEmail));
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Error loading wishlist from localStorage:', error);
        return [];
    }
}

const saveWishlistToStorage = (userEmail, wishlist) => {
    try {
        localStorage.setItem(getWishlistStorageKey(userEmail), JSON.stringify(wishlist));
    } catch (error) {
        console.error('Error saving wishlist to localStorage:', error);
    }
}

export const initialState = {
    places: [],
    loading: false,
    categories: [],
    cities: [],
    singlePlace:null,
    searchValue: "",
    activeTab: "all",
    error: null,
    isLoginPopupOpen: false,
    isUserLoggedIn: localStorage.getItem('isUserLoggedIn') === 'true',
    user: loadCurrentUserFromStorage(),
    registeredUsers: loadRegisteredUsersFromStorage(),
    wishlist: loadWishlistFromStorage(loadCurrentUserFromStorage()?.email),
    reviews: loadReviewsFromStorage(),
}

export const placesFetch = createAsyncThunk('fetch/places', async () => {
    const res = await fetch('http://localhost:5000/api/places')
    const data = await res.json()
    return data
})
export const deletePlaceFetch = createAsyncThunk('fetch/placesDelete', async (id) => {
    const res = await fetch("http://localhost:5000/api/places/" + id, { method: "DELETE" })
    const data = await res.json()
    return { data, id }
})
export const addPlaceFetch = createAsyncThunk('fetch/placesAdd', async (place) => {
    const res = await fetch("http://localhost:5000/api/places", {
        method: "POST",
        headers: {
            'Content-type': 'application/json'
        },
        body: JSON.stringify(place)
    })
    const data = await res.json()
    return data
})
export const placesSlice = createSlice({
    name: 'places',
    initialState,
    reducers: {
        getSearchValue: (state, action) => {
            state.searchValue = action.payload
        },
        getId: (state, action) => {
            console.log(action.payload)
            state.selectedId = action.payload
            console.log(state.selectedId)
        },
        toggleLoginPopup: (state) => {
            state.isLoginPopupOpen = !state.isLoginPopupOpen;
        },
        registerUser: (state, action) => {
            state.registeredUsers.push(action.payload);
            try {
                localStorage.setItem('registeredUsers', JSON.stringify(state.registeredUsers));
            } catch (error) {
                console.error('Error saving users to localStorage:', error);
            }
        },
        loginSuccess: (state, action) => {
            state.isUserLoggedIn = true;
            state.user = action.payload;
            try {
                localStorage.setItem('currentUser', JSON.stringify(action.payload));
                localStorage.setItem('isUserLoggedIn', 'true');
            } catch (error) {
                console.error('Error saving login to localStorage:', error);
            }
            // login olan user-in wishlistini localStorage-dan yukle
            state.wishlist = loadWishlistFromStorage(action.payload?.email);
        },
        logout: (state) => {
            state.isUserLoggedIn = false;
            state.user = null;
            state.wishlist = [];
            try {
                localStorage.removeItem('currentUser');
                localStorage.removeItem('isUserLoggedIn');
            } catch (error) {
                console.error('Error removing login from localStorage:', error);
            }
        },
        addReview: (state, action) => {
            state.reviews.unshift(action.payload);
            try {
                localStorage.setItem('reviews', JSON.stringify(state.reviews));
            } catch (error) {
                console.error('Error saving reviews to localStorage:', error);
            }
        },
        toggleWishlist: (state, action) => {
            const id = action.payload;
            const index = state.wishlist.indexOf(id);
            if (index === -1) {
                state.wishlist.push(id);
            } else {
                state.wishlist.splice(index, 1);
            }
            saveWishlistToStorage(state.user?.email, state.wishlist);
}
    },
    extraReducers: (builder) => {
        
        // Get All elements

        builder.addCase(placesFetch.pending, (state, action) => {
            state.loading = true
            state.error = null
        })
        builder.addCase(placesFetch.fulfilled, (state, action) => {
            state.loading = false
            state.error = null
            state.places = action.payload.data
        })
        builder.addCase(placesFetch.rejected, (state, action) => {
            state.loading = false
            state.error = true
        })
        
        //Deleting

        builder.addCase(deletePlaceFetch.pending, (state, action) => {
            console.log(action.payload)
            state.deleteLoadingId = true
            state.deleteErrorId = null
        })
        builder.addCase(deletePlaceFetch.fulfilled, (state, action) => {
            state.deleteLoadingId = false
            state.deleteErrorId = null
            state.places = state.places.filter((item) => item.id !== action.payload.id)
        })
        builder.addCase(deletePlaceFetch.rejected, (state, action) => {
            state.deleteLoadingId = false
            state.deleteErrorId = true
        })

        //Adding

        builder.addCase(addPlaceFetch.pending, (state, action) => {
            state.addLoading = true
            state.addError = null
        })
        builder.addCase(addPlaceFetch.fulfilled, (state, action) => {
            state.addLoading = false
            state.addError = null
            console.log(action.payload)
            state.places.push(action.payload)
        })
        builder.addCase(addPlaceFetch.rejected, (state, action) => {
            state.addLoading = false
            state.addError = true
        })
    }
})

export const { toggleLoginPopup, getSearchValue, deletePlace, getId, registerUser, loginSuccess, logout, addReview, toggleWishlist } = placesSlice.actions
export default placesSlice.reducer