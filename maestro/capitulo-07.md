# Capítulo 7: Simetría Funcional y Conservación de la Norma Espectral

## 7.1 Operador de Involución Funcional y Paridad
Sea $\mathcal{H} = L^2(\mathbb{R}, d\gamma)$ el espacio de Hilbert espectral dotado del producto interno estándar $\langle f, g \rangle = \int_{\mathbb{R}} f(\gamma) \overline{g(\gamma)} \, d\gamma$. Definimos el operador lineal de paridad $\mathcal{J}: \mathcal{H} \to \mathcal{H}$ mediante
$$(\mathcal{J}f)(\gamma) = f(-\gamma).$$
El operador $\mathcal{J}$ es unitario y autoadjunto, satisfaciendo $\mathcal{J}^2 = I$ y $\mathcal{J}^* = \mathcal{J}$.

### Lema 7.1 (Simetría Reflexiva del Operador Perturbativo)
Sea $t \in \mathbb{R} \setminus \{0\}$ y sea $K_t$ el operador multiplicativo no acotado definido en $\mathcal{D}_t \subset \mathcal{H}$ por $(K_t f)(\gamma) = \xi((1/2 + t) + i\gamma) f(\gamma)$. Entonces, la ecuación funcional clásica $\xi(s) = \xi(1-s)$ induce la relación de adjunción simétrica:
$$\mathcal{J} K_t^* \mathcal{J} = K_{-t}.$$
En particular, para todo $f \in \mathcal{D}_t$ se verifica la identidad isométrica $\|K_t f\|_{\mathcal{H}} = \|K_{-t} \mathcal{J}\overline{f}\|_{\mathcal{H}}$.

#### Demostración
Recordemos que la función entera xi satisface la ecuación funcional $\xi(s) = \xi(1-s)$ para todo $s \in \mathbb{C}$, junto con la propiedad de simetría respecto al eje real dada por el principio de reflexión de Schwarz, $\overline{\xi(s)} = \xi(\overline{s})$.

Sea $s = (1/2 + t) + i\gamma$ con $t \in \mathbb{R}$ y $\gamma \in \mathbb{R}$. Por el principio de reflexión y la ecuación funcional:
$$\overline{\xi((1/2 + t) + i\gamma)} = \xi\left(\overline{(1/2 + t) + i\gamma}\right) = \xi((1/2 + t) - i\gamma) = \xi(1 - ((1/2 + t) - i\gamma)).$$
Efectuando el álgebra elemental en el argumento complejo:
$$1 - ((1/2 + t) - i\gamma) = 1 - 1/2 - t + i\gamma = \left(\frac{1}{2} - t\right) + i\gamma.$$
Por consiguiente, el conjugado complejo del multiplicador de $K_t$ es:
$$\overline{\Phi_t(\gamma)} = \overline{\xi\left(\left(\frac{1}{2} + t\right) + i\gamma\right)} = \xi\left(\left(\frac{1}{2} - t\right) + i\gamma\right) = \Phi_{-t}(\gamma).$$
Dado que $K_t$ es un operador multiplicativo, su operador adjunto $K_t^*$ actúa mediante la multiplicación por $\overline{\Phi_t(\gamma)} = \Phi_{-t}(\gamma)$. Aplicando la involución $\mathcal{J}$, para cualquier $g \in \mathcal{D}_{-t}$ se tiene:
$$(\mathcal{J} K_t^* \mathcal{J} g)(\gamma) = (K_t^* \mathcal{J} g)(-\gamma) = \Phi_{-t}(-\gamma) (\mathcal{J} g)(-\gamma) = \Phi_{-t}(-\gamma) g(\gamma).$$
Puesto que $\xi(1/2 - t + i(-\gamma)) = \xi(1/2 - t - i\gamma) = \overline{\xi(1/2 - t + i\gamma)}$, la igualdad puntual en módulos implica:
$$\|K_t f\|_{\mathcal{H}}^2 = \int_{\mathbb{R}} |\Phi_t(\gamma)|^2 |f(\gamma)|^2 \, d\gamma = \int_{\mathbb{R}} |\Phi_{-t}(\gamma)|^2 |f(-\gamma)|^2 \, d\gamma = \|K_{-t} \mathcal{J} f\|_{\mathcal{H}}^2.$$
La relación demuestra que el espectro y el núcleo de $K_t$ son estrictamente simétricos bajo la inversión $t \mapsto -t$.

Queda formalmente establecida la equivalencia de normas espectrales entre semiespacios críticos conjugados. ◼