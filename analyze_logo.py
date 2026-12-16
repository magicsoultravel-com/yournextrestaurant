#!/usr/bin/env python3
import struct

with open('/home/pb/galantwarszawski/assets/img/logo.png', 'rb') as f:
    data = f.read()

print(f'File size: {len(data)} bytes')
print(f'First 8 bytes (PNG sig): {data[:8]}')

# Parse IHDR
if len(data) > 24 and data[8:12] == b'IHDR':
    width = struct.unpack('>I', data[16:20])[0]
    height = struct.unpack('>I', data[20:24])[0]
    bit_depth = data[24]
    color_type = data[25]
    print(f'Width: {width}, Height: {height}')
    print(f'Bit depth: {bit_depth}, Color type: {color_type}')

# Check for IDAT
if b'IDAT' in data:
    print('Contains IDAT chunk (image data)')

# Check for IEND
if len(data) > 8 and data[-4:] == b'IEND':
    print('Contains IEND chunk')
elif len(data) > 12 and data[-12:-4] == b'IEND':
    print('Contains IEND chunk (alternative)')
else:
    print('No IEND chunk found at end')

# Print hex of last 20 bytes
print(f'Last 20 bytes hex: {data[-20:].hex()}')