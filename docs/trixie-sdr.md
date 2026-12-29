# SDR checks on Debian 13 (Trixie)

The Trixie SDR workflow runs in a clean Debian arm64 container. It uses Debian packages, including the stock librtlsdr driver. No receiver, desktop or privileged USB access is required.

- Check the library loaded by RadioKiosk against the installed package version. A library filename is not a package version.
- Check external programs for unresolved libraries. Debian's readsb takes unsigned 8-bit IQ from rtl_sdr. Exercise its input and verify the SBS socket on port 30003.
- Start welle-cli with silent IQ and read its actual mux.json. Version 2.4 can return a frame timestamp on silence. Verify that a real scan of this block terminates without finding stations.
- Run the full unit suite, including delayed services and simulated decoder failures.

## Reproduce in a disposable ARM64 container

From the checkout on an ARM64 Docker host (or with ARM64 emulation enabled) run

```sh
docker run --rm --platform linux/arm64 -v "$PWD:/src:ro" -w /src \
  -e DEBIAN_FRONTEND=noninteractive -e PYTHONDONTWRITEBYTECODE=1 debian:trixie-slim sh -ec '
    apt-get update
    apt-get install -y --no-install-recommends python3 python3-aiohttp python3-numpy python3-pil python3-sgp4 rtl-sdr welle.io rtl-433 rtl-ais readsb
    python3 -m tools.trixie_sdr
    python3 -m unittest -v'
```

## Remaining check on a Raspberry Pi

Keep the same antenna, frequency, location and gain. Record the OS release, RadioKiosk diagnostics and the exact working manual command. Stop reception before running another decoder. Compare a known local DAB block in the interface with welle-cli on that block, then check AIS, ADS-B and a known 433 MHz transmitter with the V3 and V4. Compare the library paths if programs under /usr/local and /usr/bin coexist.

The container cannot measure sensitivity, check USB power or reproduce the timing of a Pi 3 under desktop load. It also does not test the Raspberry Pi OS installer or Raspberry Pi-specific packages.
