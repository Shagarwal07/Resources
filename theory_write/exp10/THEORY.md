# Experiment No. 10 — Face Detection System to Recognise Faces in a Frame or Image using OpenCV
**Course Outcomes:** CO5

## 1. Aim
To build a **face detection system** that recognises (locates) faces in a frame or an image using **OpenCV**.

## 2. Theory
The **Viola–Jones detector**, used by OpenCV's `CascadeClassifier`, slides a window over the image at several scales and decides whether the window contains a face:
- **Haar-like features** are differences of pixel sums in adjacent rectangles (eyes are darker than cheeks), computed in constant time using the **integral image**.
- **AdaBoost** picks the most useful features, and a **cascade** of stages rejects most non-face windows early, enabling real-time detection.

| Parameter | Meaning |
| :--- | :--- |
| `scaleFactor = 1.1` | Image is reduced by `10%` at each scale of the image pyramid |
| `minNeighbors = 5` | A detection must be confirmed by 5 overlapping windows (fewer false positives) |
| `minSize = (40, 40)` | Ignore candidate faces smaller than `40 × 40` pixels |

## 3. Algorithm / Steps
1. Load the pre-trained cascades `haarcascade_frontalface_default.xml` and `haarcascade_eye.xml`.
2. Read an image (or capture a frame from the webcam with `cv2.VideoCapture(0)`).
3. Convert to grayscale and equalise the histogram.
4. Call `detectMultiScale()` to get a bounding box `(x, y, w, h)` for every face.
5. Search for eyes inside the upper part of each face region.
6. Draw rectangles and labels, display / save the result; for webcam mode loop until `q` is pressed.

## 4. Program (`experiments/exp10_face_detection.py`)
```python
"""Experiment 10: Face detection in an image (and webcam frames) using OpenCV."""
import sys
import cv2
from skimage import data  # only used for a free sample photo containing a face

face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_eye.xml")
print("OpenCV version:", cv2.__version__)
print("Cascade loaded:", not face_cascade.empty())


def detect(frame):
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    gray = cv2.equalizeHist(gray)
    faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(40, 40))
    for (x, y, w, h) in faces:
        cv2.rectangle(frame, (x, y), (x + w, y + h), (0, 255, 0), 3)
        cv2.putText(frame, "Face", (x, y - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2)
        roi = gray[y:y + h // 2 + h // 6, x:x + w]  # eyes are in the upper half
        for (ex, ey, ew, eh) in eye_cascade.detectMultiScale(roi, 1.1, 8, minSize=(15, 15)):
            cv2.rectangle(frame, (x + ex, y + ey), (x + ex + ew, y + ey + eh), (255, 0, 0), 2)
    return frame, faces


if len(sys.argv) > 1 and sys.argv[1] == "--webcam":
    cap = cv2.VideoCapture(0)  # live detection, press q to quit
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        frame, faces = detect(frame)
        cv2.putText(frame, f"Faces: {len(faces)}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)
        cv2.imshow("Face Detection - press q to quit", frame)
        if cv2.waitKey(1) & 0xFF == ord("q"):
            break
    cap.release(); cv2.destroyAllWindows()
else:
    path = sys.argv[1] if len(sys.argv) > 1 else None
    img = cv2.imread(path) if path else cv2.cvtColor(data.astronaut(), cv2.COLOR_RGB2BGR)
    print("Image size:", img.shape[1], "x", img.shape[0])
    cv2.imwrite("outputs/exp10_input.png", img)
    out, faces = detect(img.copy())
    print("Number of faces detected:", len(faces))
    for i, (x, y, w, h) in enumerate(faces, 1):
        print(f"  Face {i}: x={x}, y={y}, width={w}, height={h}")
    cv2.imwrite("outputs/exp10_detected.png", out)
    print("Result saved to outputs/exp10_detected.png")
```

## 5. Output
```text
OpenCV version: 4.14.0
Cascade loaded: True
Image size: 512 x 512
Number of faces detected: 1
  Face 1: x=177, y=67, width=93, height=93
Result saved to outputs/exp10_detected.png
```
- **Images generated:** `outputs/exp10_input.png`, `outputs/exp10_detected.png`

## 6. Result / Observations
- One face was detected at `(x = 177, y = 67)` with size `93 × 93` pixels, and both eyes were located inside the face region.
- Raising `minNeighbors` reduces false detections but may miss small faces; lowering `scaleFactor` finds more faces at the cost of speed.

## 7. Viva Questions
- **Q1. What is a Haar cascade?**
  A series of boosted classifiers using Haar-like features, trained to detect an object such as a face.
- **Q2. Why convert the image to grayscale?**
  Haar features use intensity only; grayscale reduces computation and removes colour variation.
- **Q3. What is the integral image?**
  A table where each pixel stores the sum of all pixels above and to the left, so any rectangle sum is computed in constant time.
- **Q4. What does `detectMultiScale` return?**
  A list of rectangles `(x, y, width, height)`, one for every detected face.

## 8. Conclusion
A face detection system was built using OpenCV's Haar cascade classifier. It correctly located the face and eyes in the test image, and the same `detect()` function runs on live webcam frames, demonstrating a practical computer-vision application of machine learning.
