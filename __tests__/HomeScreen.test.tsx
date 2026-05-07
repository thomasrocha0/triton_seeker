import React from 'react'
import { render } from '@testing-library/react-native'
import HomeScreen from '@/app/(tabs)/index'

describe('HomeScreen', () => {
  it('renders without crashing', () => {
    const { root } = render(<HomeScreen />)
    expect(root).toBeTruthy()
  })
})
