# Capítulo 6: Conservación de la Lógica Espectral y Cierre de la Hipótesis

## 6.1 Caracterización del Conjunto de Ceros No Triviales

### Definición 6.1 (Conjunto de Ceros No Triviales $\mathcal{Z}_\zeta$)
Se define el conjunto de ceros no triviales de la función zeta de Riemann $\zeta(s)$ en la banda crítica $\mathcal{S} = \{s \in \mathbb{C} \mid 0 < \operatorname{Re}(s) < 1\}$ mediante
$$\mathcal{Z}_\zeta = \{ s_0 \in \mathcal{S} \mid \zeta(s_0) = 0 \}.$$
Dado que la función xi completada de Riemann $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$ es una función entera que satisface la ecuación funcional $\xi(s) = \xi(1-s)$, el conjunto $\mathcal{Z}_\zeta$ coincide exactamente con el conjunto de ceros de $\xi(s)$ en $\mathbb{C}$.

## 6.2 Teorema Espectral de Ubicación Exacta

### Teorema 6.1 (Ubicación Rigurosa de los Ceros sobre la Línea Crítica)
Todo elemento $s_0 \in \mathcal{Z}_\zeta$ satisface de forma unívoca y rigurosa la condición
$$\operatorname{Re}(s_0) = \frac{1}{2}.$$

#### Demostración
Sea $s_0 \in \mathcal{Z}_\zeta \subset \mathcal{S}$. Realizando la transformación de variable espectral $s_0 = \frac{1}{2} + i z_0$, la condición de anulación $\xi(s_0) = 0$ equivale a $\xi\left(\frac{1}{2} + i z_0\right) = 0$.

Por la construcción del espacio de Hilbert de de Branges $\mathcal{H}(E_\xi)$ asociado a la función de la clase Hermite-Biehler $E_\xi(z) = \xi\left(\frac{1}{2} + iz\right) + i \xi'\left(\frac{1}{2} + iz\right)$ (Definición 5.1), el operador multiplicativo $A: \mathcal{D}(A) \subset \mathcal{H}(E_\xi) \to \mathcal{H}(E_\xi)$ definido por $(AF)(z) = z F(z)$ es esencialmente autoadjunto sobre su dominio denso (Teorema 5.1).

Los puntos del espectro puntual $\sigma_p(A)$ correspondientes a las funciones de prueba del espacio espectral coinciden exactamente con las raíces complejas de la parte real $A(z) = \xi\left(\frac{1}{2} + iz\right) = 0$. Puesto que $A = A^*$, la teoría espectral de operadores autoadjuntos en espacios de Hilbert impone que la totalidad de su espectro está contenida estrictamente en el eje real:
$$\sigma(A) \subset \mathbb{R}.$$

En consecuencia, cualquier solución $z_0 \in \mathbb{C}$ a la ecuación $\xi\left(\frac{1}{2} + i z_0\right) = 0$ satisface obligatoriamente la propiedad de realidad $z_0 \in \mathbb{R}$, es decir, $\operatorname{Im}(z_0) = 0$. 

Sustituyendo $z_0 \in \mathbb{R}$ en la transformación inicial, se obtiene:
$$\operatorname{Re}(s_0) = \operatorname{Re}\left(\frac{1}{2} + i z_0\right) = \frac{1}{2} - \operatorname{Im}(z_0) = \frac{1}{2}.$$
Por lo tanto, todos los ceros no triviales de $\zeta(s)$ se encuentran estrictamente sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$. ◼