import api from './api'

export interface CenterProfile {
  id: number
  name: string
  username: string
  email: string
  location?: string
  phone_number?: string
  description?: string
  img_url?: string
  status?: string
}

export const centerProfileService = {
  /**
   * Get the authenticated center's profile
   */
  async getProfile(): Promise<CenterProfile> {
    const response = await api.get<{ data: CenterProfile }>('/center/profile')
    return response.data.data
  },

  /**
   * Update the authenticated center's profile
   */
  async updateProfile(data: {
    description?: string
    location?: string
    phone_number?: string
    image?: File
  }): Promise<CenterProfile> {
    const formData = new FormData()
    
    if (data.description !== undefined) {
      formData.append('description', data.description)
    }
    if (data.location !== undefined) {
      formData.append('location', data.location)
    }
    if (data.phone_number !== undefined) {
      formData.append('phone_number', data.phone_number)
    }
    if (data.image) {
      formData.append('image', data.image)
    }

    const response = await api.put<{ data: CenterProfile; message: string }>(
      '/center/profile',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    return response.data.data
  },
}

