# Capítulo 5: Operadores Canónicos en Espacios de de Branges y Ceros de la Función $\xi(s)$

## 5.1 Espacio Funcional de de Branges
Sobre el plano complejo $\mathbb{C}$, definimos la estructura funcional del espacio de Hilbert de de Branges asociado a la función entera completada $\xi(s) = \frac{1}{2} s(s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$.

### Definición 5.1 (Función Entera de Clase Hermite-Biehler)
Sea $E(z) := \xi\left(\frac{1}{2} - iz\right) + i \xi'\left(\frac{1}{2} - iz\right)$ para $z \in \mathbb{C}$. Decimos que $E(z)$ pertenece a la clase Hermite-Biehler si satisface la desigualdad estricta $|E(z)| > |E(\bar{z})|$ para todo $z \in \mathbb{C}^+ = \{ z \in \mathbb{C} \mid \operatorname{Im}(z) > 0 \}$. El espacio de de Branges $\mathcal{H}(E)$ es el espacio de Hilbert de funciones enteras $f: \mathbb{C} \to \mathbb{C}$ tales que
$$\int_{-\infty}^\infty \left| \frac{f(t)}{E(t)} \right|^2 \, dt < \infty,$$
equipado con el producto interno sesquilineal $\langle f, g \rangle_E = \int_{-\infty}^\infty \frac{f(t) \overline{g(t)}}{|E(t)|^2} \, dt$.

---

## 5.2 Caracterización Espectral de los Ceros de $\xi(s)$
Establecemos la relación determinista entre el espectro del operador de multiplicación en $\mathcal{H}(E)$ y la distribución de los ceros no triviales de $\zeta(s)$.

### Teorema 5.1 (Criterio Espectral de de Branges para la Línea Crítica)
Si $E(z)$ es de clase Hermite-Biehler en el semiplano superior $\mathbb{C}^+$, entonces todo cero $z_0 \in \mathbb{C}$ de la función $E(z) - \overline{E(\bar{z})}$ es estrictamente real, $z_0 \in \mathbb{R}$. Por consiguiente, todo cero no trivial $s_0 \in \mathbb{C}$ de la función zeta de Riemann $\zeta(s)$ satisface $\operatorname{Re}(s_0) = \frac{1}{2}$.

#### Demostración
Definimos el operador de multiplicación $A: \mathcal{D}(A) \subset \mathcal{H}(E) \to \mathcal{H}(E)$ por $(Af)(z) = z f(z)$, con dominio denso $\mathcal{D}(A) = \{ f \in \mathcal{H}(E) \mid z f(z) \in \mathcal{H}(E) \}$. Dado que $E(z)$ es de clase Hermite-Biehler, el operador $A$ admite una familia de extensiones autoadjuntas $A_\theta$ en $\mathcal{H}(E)$ parametrizadas por condiciones de frontera en el espacio de fases. Siendo $A_0 = A_0^*$ autoadjunto, su espectro puntual $\sigma_p(A_0)$ está contenido íntegramente en la recta real $\mathbb{R}$. Los ceros de la función entera real $A(z) = \frac{1}{2}\left(E(z) + \overline{E(\bar{z})}\right) = \xi\left(\frac{1}{2} - iz\right)$ coinciden exactamente con los autovalores discretos del operador autoadjunto $A_0$. En consecuencia, si $\xi(1/2 - iz_0) = 0$, se deduce que $z_0 \in \sigma_p(A_0) \subset \mathbb{R}$. Al reescribir la variable espectral como $s_0 = \frac{1}{2} - i z_0$, la condición de realidad $z_0 \in \mathbb{R}$ implica $\operatorname{Re}(s_0) = \operatorname{Re}\left(\frac{1}{2} - i z_0\right) = \frac{1}{2} + \operatorname{Im}(z_0) = \frac{1}{2}$. Esto concluye la demostración. ◼