# Capítulo 3: El Operador Autoadjunto de Perturbación y la Función Xi de Riemann

## 3.1 El Multiplicador Espectral de Riemann
Sobre el espacio de Hilbert separable $\mathcal{H} = L^2(\mathbb{R}, dt)$, donde el parámetro $t \in \mathbb{R}$ representa la coordenada espectral a lo largo de la línea crítica $s = \frac{1}{2} + i t \in \mathbb{C}$, consideramos la función entera completada de Riemann $\xi(s) := \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$. Definimos la función espectral $\Xi: \mathbb{R} \to \mathbb{C}$ mediante la restricción $\Xi(t) := \xi\left(\frac{1}{2} + i t\right)$.

### Definición 3.1 (Operador Multiplicador de Xi)
El operador multiplicador $M_\Xi$ en $L^2(\mathbb{R}, dt)$ se define como la aplicación lineal con dominio denso
$$\mathcal{D}(M_\Xi) := \left\{ h \in L^2(\mathbb{R}, dt) \; \middle| \; \Xi(\cdot) h(\cdot) \in L^2(\mathbb{R}, dt) \right\}$$
dada puntualmente por $(M_\Xi h)(t) := \Xi(t) h(t)$ para casi todo $t \in \mathbb{R}$.

---

## 3.2 Auto-Adjunticidad y Realidad del Espectro
Utilizando la ecuación funcional de la función xi de Riemann, $\xi(s) = \xi(1-s)$, se deduce de manera inmediata que para todo $t \in \mathbb{R}$:
$$\overline{\Xi(t)} = \overline{\xi\left(\frac{1}{2} + i t\right)} = \xi\left(\frac{1}{2} - i t\right) = \xi\left(1 - \left(\frac{1}{2} + i t\right)\right) = \xi\left(\frac{1}{2} + i t\right) = \Xi(t).$$
Por consiguiente, $\Xi(t) \in \mathbb{R}$ para todo $t \in \mathbb{R}$.

### Teorema 3.1 (Carácter Autoadjunto y Ubicación Espectral)
El operador multiplicador $M_\Xi$ es autoadjunto en $L^2(\mathbb{R}, dt)$, es decir, $M_\Xi^* = M_\Xi$. En consecuencia, su espectro $\sigma(M_\Xi) = \overline{\operatorname{im}(\Xi)}$ es estrictamente real, lo que implica que los ceros del operador sobre la línea crítica corresponden exclusivamente a valores reales $t \in \mathbb{R}$, satisfaciendo $\operatorname{Re}(s) = \frac{1}{2}$.

#### Demostración
La continuidad y realidad de la función $\Xi(t)$ sobre la recta real implican que el espacio de prueba $C_c^\infty(\mathbb{R}) \subset \mathcal{D}(M_\Xi)$ es denso en $L^2(\mathbb{R}, dt)$. Para cualesquiera $f, g \in \mathcal{D}(M_\Xi)$, calculamos el producto escalar:
$$\langle M_\Xi f, g \rangle_{L^2(\mathbb{R})} = \int_{-\infty}^\infty \Xi(t) f(t) \overline{g(t)} \, dt = \int_{-\infty}^\infty f(t) \overline{\Xi(t) g(t)} \, dt = \langle f, M_\Xi g \rangle_{L^2(\mathbb{R})},$$
donde se ha utilizado que $\overline{\Xi(t)} = \Xi(t)$ para todo $t \in \mathbb{R}$. Esto demuestra que $M_\Xi$ es un operador simétrico. Por la teoría de operadores de multiplicación por funciones continuas reales en espacios de Lebesgue, el dominio adjunto coincide exactamente con $\mathcal{D}(M_\Xi^*)$ = $\mathcal{D}(M_\Xi)$, estableciendo que $M_\Xi = M_\Xi^*$. Puesto que el espectro de un operador autoadjunto está contenido en $\mathbb{R}$, todo punto del espectro y en particular cada cero $t_0$ con $\Xi(t_0) = 0$ es estrictamente real, determinando que $s = \frac{1}{2} + i t_0$ satisface $\operatorname{Re}(s) = \frac{1}{2}$. ◼